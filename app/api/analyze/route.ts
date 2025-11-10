import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabaseServer';
import { analyzeFinancialData } from '@/lib/openai/client';
import { extractTextFromPDF } from '@/utils/pdfParser';

export const maxDuration = 60; // For long-running API calls

export async function POST(request: NextRequest) {
  try {
    console.log('🔍 Starting analysis...');
    
    const { filePath, userId } = await request.json();
    console.log('📝 Received:', { filePath, userId });

    if (!filePath || !userId) {
      console.error('❌ Missing parameters');
      return NextResponse.json(
        { error: 'Missing required parameters', details: { filePath: !!filePath, userId: !!userId } },
        { status: 400 }
      );
    }

    // Check environment variables
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      console.error('❌ Missing Supabase environment variables');
      return NextResponse.json(
        { error: 'Server configuration error: Missing Supabase credentials' },
        { status: 500 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      console.error('❌ Missing OpenAI API key');
      return NextResponse.json(
        { error: 'Server configuration error: Missing OpenAI API key' },
        { status: 500 }
      );
    }

    const supabase = createServerClient();
    console.log('✅ Supabase client created');

    // Download PDF from Supabase Storage
    console.log('📥 Downloading file from storage...');
    const { data: fileData, error: downloadError } = await supabase.storage
      .from('bank-statements')
      .download(filePath);

    if (downloadError) {
      console.error('❌ Download error:', downloadError);
      return NextResponse.json(
        { error: 'Failed to download file from storage', details: downloadError.message },
        { status: 500 }
      );
    }

    console.log('✅ File downloaded successfully');

    // Convert to ArrayBuffer
    console.log('🔄 Converting to ArrayBuffer...');
    const arrayBuffer = await fileData.arrayBuffer();
    const uint8array = new Uint8Array(arrayBuffer);
    console.log(`✅ Buffer created: ${uint8array.byteLength} bytes`);

    // Extract text from PDF
    console.log('📄 Extracting text from PDF...');
    let pdfText: string;
    try {
      pdfText = await extractTextFromPDF(arrayBuffer);
      console.log(`✅ Text extracted: ${pdfText.length} characters`);
      console.log('First 200 chars:', pdfText.substring(0, 200));
    } catch (pdfError) {
      console.error('❌ PDF extraction error:', pdfError);
      return NextResponse.json(
        { error: 'Failed to extract text from PDF', details: pdfError instanceof Error ? pdfError.message : 'Unknown error' },
        { status: 500 }
      );
    }

    if (!pdfText || pdfText.length < 50) {
      console.error('❌ PDF text too short or empty');
      return NextResponse.json(
        { error: 'PDF appears to be empty or unreadable', details: `Only ${pdfText?.length || 0} characters extracted` },
        { status: 400 }
      );
    }

    // Analyze with OpenAI
    console.log('🤖 Sending to OpenAI...');
    let analysisResult;
    try {
      analysisResult = await analyzeFinancialData(pdfText);
      console.log('✅ OpenAI analysis complete');
      console.log('Analysis result:', JSON.stringify(analysisResult, null, 2));
    } catch (aiError) {
      console.error('❌ OpenAI error:', aiError);
      return NextResponse.json(
        { 
          error: 'Failed to analyze with AI', 
          details: aiError instanceof Error ? aiError.message : 'Unknown error',
          hint: 'Check your OpenAI API key and rate limits'
        },
        { status: 500 }
      );
    }

    // Validate the analysis result
    if (!analysisResult || !analysisResult.summary) {
      console.error('❌ Invalid analysis result structure');
      return NextResponse.json(
        { error: 'Invalid analysis result from AI', details: 'Missing required fields' },
        { status: 500 }
      );
    }

    // Save analysis to database
    console.log('💾 Saving to database...');
    const { data: dbData, error: dbError } = await supabase
      .from('analyses')
      .insert({
        user_id: userId,
        file_name: filePath.split('/').pop(),
        file_path: filePath,
        analysis_data: analysisResult,
        total_income: analysisResult.summary.totalIncome,
        total_expenses: analysisResult.summary.totalExpenses,
        net_savings: analysisResult.summary.netSavings,
        savings_rate: analysisResult.summary.savingsRate,
      })
      .select()
      .single();

    if (dbError) {
      console.error('❌ Database error:', dbError);
      return NextResponse.json(
        { error: 'Failed to save analysis to database', details: dbError.message },
        { status: 500 }
      );
    }

    console.log('✅ Analysis saved successfully!');

    return NextResponse.json({
      success: true,
      analysis: analysisResult,
      analysisId: dbData.id,
    });
  } catch (error) {
    console.error('❌ Unexpected error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to analyze statement',
        details: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined
      },
      { status: 500 }
    );
  }
}