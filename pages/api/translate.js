export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { text, src_lang, tgt_lang } = req.body;

    if (!text || !src_lang || !tgt_lang) {
      return res.status(400).json({ 
        error: 'Missing required fields: text, src_lang, tgt_lang' 
      });
    }

    const HF_TOKEN = process.env.HF_TOKEN;
    
    if (!HF_TOKEN) {
      return res.status(500).json({ 
        error: 'Hugging Face API token not configured' 
      });
    }

    const langCodeMap = {
      'en': 'en_XX',
      'es': 'es_XX',
      'fr': 'fr_XX',
      'de': 'de_DE',
      'hi': 'hi_IN',
      'zh': 'zh_CN',
      'ar': 'ar_AR',
      'pt': 'pt_XX',
      'ru': 'ru_RU',
      'ja': 'ja_XX',
      'ko': 'ko_KR',
      'it': 'it_IT',
      'nl': 'nl_XX',
      'pl': 'pl_PL',
      'tr': 'tr_TR',
      'vi': 'vi_VN',
      'th': 'th_TH',
      'id': 'id_ID',
      'uk': 'uk_UA',
      'ro': 'ro_RO'
    };

    const srcLangCode = langCodeMap[src_lang] || 'eng_Latn';
    const tgtLangCode = langCodeMap[tgt_lang] || 'eng_Latn';

    console.log('Calling Hugging Face API with:', { srcLangCode, tgtLangCode, textLength: text.length });
    
    const response = await fetch(
      'https://api-inference.huggingface.co/models/facebook/mbart-large-50-many-to-many-mmt',
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${HF_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: text,
          parameters: {
            src_lang: srcLangCode,
            tgt_lang: tgtLangCode,
          },
        }),
      }
    );

    console.log('Hugging Face API response status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      let errorData = {};
      try {
        errorData = JSON.parse(errorText);
      } catch (e) {
        errorData = { rawError: errorText };
      }
      console.error('Hugging Face API error:', errorData);
      console.error('Response status:', response.status);
      console.error('Response headers:', Object.fromEntries(response.headers.entries()));
      
      if (response.status === 503) {
        return res.status(503).json({ 
          error: 'Translation model is loading. Please try again in a few seconds.',
          isLoading: true
        });
      }
      
      return res.status(response.status).json({ 
        error: errorData.error || errorData.rawError || 'Translation failed',
        details: errorData
      });
    }

    const data = await response.json();
    console.log('Hugging Face API response data:', JSON.stringify(data).substring(0, 500));
    
    let translatedText = '';
    
    if (Array.isArray(data) && data.length > 0) {
      translatedText = data[0].translation_text || data[0].generated_text || '';
    } else if (data.translation_text) {
      translatedText = data.translation_text;
    } else if (data.generated_text) {
      translatedText = data.generated_text;
    }

    if (!translatedText) {
      console.error('Could not extract translation from response:', data);
      return res.status(500).json({ 
        error: 'Translation returned empty result',
        rawResponse: data
      });
    }

    console.log('Extracted translation:', translatedText);

    return res.status(200).json({ 
      translatedText,
      success: true 
    });

  } catch (error) {
    console.error('Translation API error:', error);
    return res.status(500).json({ 
      error: 'Internal server error during translation',
      details: error.message 
    });
  }
}
