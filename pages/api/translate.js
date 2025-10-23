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

    console.log('Translating:', { src_lang, tgt_lang, textLength: text.length });
    
    const modelMap = {
      'en-es': 'Helsinki-NLP/opus-mt-en-es',
      'en-hi': 'Helsinki-NLP/opus-mt-en-hi',
      'en-fr': 'Helsinki-NLP/opus-mt-en-fr',
      'en-de': 'Helsinki-NLP/opus-mt-en-de',
      'en-zh': 'Helsinki-NLP/opus-mt-en-zh',
      'en-ar': 'Helsinki-NLP/opus-mt-en-ar',
      'en-pt': 'Helsinki-NLP/opus-mt-en-pt',
      'en-ru': 'Helsinki-NLP/opus-mt-en-ru',
      'en-ja': 'Helsinki-NLP/opus-mt-en-jap',
      'en-ko': 'Helsinki-NLP/opus-mt-en-ko',
      'en-it': 'Helsinki-NLP/opus-mt-en-it',
      'en-nl': 'Helsinki-NLP/opus-mt-en-nl',
      'en-pl': 'Helsinki-NLP/opus-mt-en-pl',
      'en-tr': 'Helsinki-NLP/opus-mt-en-tr',
      'en-vi': 'Helsinki-NLP/opus-mt-en-vi',
      'en-th': 'Helsinki-NLP/opus-mt-en-th',
      'en-id': 'Helsinki-NLP/opus-mt-en-id',
      'en-uk': 'Helsinki-NLP/opus-mt-en-uk',
      'en-ro': 'Helsinki-NLP/opus-mt-en-ro',
      'es-en': 'Helsinki-NLP/opus-mt-es-en',
      'hi-en': 'Helsinki-NLP/opus-mt-hi-en',
      'fr-en': 'Helsinki-NLP/opus-mt-fr-en',
      'de-en': 'Helsinki-NLP/opus-mt-de-en',
      'zh-en': 'Helsinki-NLP/opus-mt-zh-en',
      'ar-en': 'Helsinki-NLP/opus-mt-ar-en',
      'pt-en': 'Helsinki-NLP/opus-mt-pt-en',
      'ru-en': 'Helsinki-NLP/opus-mt-ru-en',
      'ja-en': 'Helsinki-NLP/opus-mt-jap-en',
      'ko-en': 'Helsinki-NLP/opus-mt-ko-en',
      'it-en': 'Helsinki-NLP/opus-mt-it-en',
      'nl-en': 'Helsinki-NLP/opus-mt-nl-en',
      'pl-en': 'Helsinki-NLP/opus-mt-pl-en',
      'tr-en': 'Helsinki-NLP/opus-mt-tr-en',
      'vi-en': 'Helsinki-NLP/opus-mt-vi-en',
      'th-en': 'Helsinki-NLP/opus-mt-th-en',
      'id-en': 'Helsinki-NLP/opus-mt-id-en',
      'uk-en': 'Helsinki-NLP/opus-mt-uk-en',
      'ro-en': 'Helsinki-NLP/opus-mt-ro-en',
    };

    const modelKey = `${src_lang}-${tgt_lang}`;
    let modelName = modelMap[modelKey];
    
    if (!modelName) {
      if (src_lang === tgt_lang) {
        return res.status(200).json({ translatedText: text, success: true });
      }
      
      const intermediateEn = modelMap[`${src_lang}-en`];
      const enToTarget = modelMap[`en-${tgt_lang}`];
      
      if (intermediateEn && enToTarget) {
        try {
          const step1Response = await fetch(
            `https://api-inference.huggingface.co/models/${intermediateEn}`,
            {
              method: 'POST',
              headers: {
                'Authorization': `Bearer ${HF_TOKEN}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ inputs: text }),
            }
          );

          if (!step1Response.ok) {
            throw new Error('First translation step failed');
          }

          const step1Data = await step1Response.json();
          const englishText = Array.isArray(step1Data) ? step1Data[0].translation_text : step1Data.translation_text;

          const step2Response = await fetch(
            `https://api-inference.huggingface.co/models/${enToTarget}`,
            {
              method: 'POST',
              headers: {
                'Authorization': `Bearer ${HF_TOKEN}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ inputs: englishText }),
            }
          );

          if (!step2Response.ok) {
            throw new Error('Second translation step failed');
          }

          const step2Data = await step2Response.json();
          const translatedText = Array.isArray(step2Data) ? step2Data[0].translation_text : step2Data.translation_text;

          return res.status(200).json({ translatedText, success: true });
        } catch (error) {
          console.error('Two-step translation error:', error);
          return res.status(500).json({ 
            error: `Translation from ${src_lang} to ${tgt_lang} not supported directly. Try using English as intermediate language.` 
          });
        }
      }
      
      return res.status(400).json({ 
        error: `Translation from ${src_lang} to ${tgt_lang} is not supported. Try translating through English first.` 
      });
    }

    const response = await fetch(
      `https://api-inference.huggingface.co/models/${modelName}`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${HF_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: text,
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
    } else if (data[0]) {
      translatedText = data[0];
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
