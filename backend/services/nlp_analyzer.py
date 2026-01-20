"""
NLP Analyzer - Groq Llama 3 ile Gelişmiş Gluten Analizi
"""
from typing import Dict, List, Any
import os
import json
import re
from pathlib import Path
from dotenv import load_dotenv

# Environment variables
load_dotenv(Path(__file__).parent.parent / ".env")

try:
    from groq import Groq
    HAS_GROQ = True
except ImportError:
    HAS_GROQ = False

from utils.logger import logger

class NLPAnalyzer:
    """Groq Llama 3 destekli gelişmiş analiz motoru"""
    
    def __init__(self):
        self.api_key = os.getenv("GROQ_API_KEY")
        self.client = None
        self.model = "meta-llama/llama-4-maverick-17b-128e-instruct"
        
        if HAS_GROQ and self.api_key:
            try:
                self.client = Groq(api_key=self.api_key)
                logger.info(f"🤖 Groq AI başlatıldı (Model: {self.model})")
            except Exception as e:
                logger.error(f"❌ Groq başlatılamadı: {str(e)}")
        else:
            logger.warning("⚠️  Groq API anahtarı veya kütüphanesi eksik. Basit analiz kullanılacak.")

    def analyze_text(self, text: str) -> Dict[str, Any]:
        """
        OCR'dan gelen metni Llama 3 ile analiz et
        """
        # Eğer Groq yoksa veya metin çok kısaysa basit fallback döndür
        if not self.client or not text or len(text) < 5:
            return self._fallback_analysis(text)

        try:
            prompt = f"""
            Sen uzman bir diyetisyen ve gıda mühendisisin. Görevin, verilen ürün içerik metnini Çölyak hastaları ve gluten hassasiyeti olanlar için analiz etmek.
            
            Analiz Edilecek Metin:
            "{text}"

            Aşağıdaki JSON formatında yanıt ver (Sadece JSON):
            {{
                "risk_level": "safe" | "risky" | "dangerous",
                "explanation": "Kısa ve net açıklama (Türkçe)",
                "detected_ingredients": [
                    {{
                        "name": "Malzeme adı",
                        "risk": "safe" | "risky" | "dangerous",
                        "reason": "Neden riskli olduğu"
                    }}
                ],
                "recommendations": ["Tavsiye 1", "Tavsiye 2"]
            }}

            Kurallar:
            1. "Buğday", "Arpa", "Çavdar", "Yulaf" (glutensiz sertifikasızsa), "Malt" kesinlikle "dangerous".
            2. "Eser miktarda gluten içerebilir" ibaresi varsa "risky".
            3. Bilinmeyen katkı maddeleri veya "modifiye nişasta" (kaynağı belirsizse) "risky".
            4. Sadece JSON döndür, başka metin ekleme.
            """

            chat_completion = self.client.chat.completions.create(
                messages=[
                    {
                        "role": "system",
                        "content": "Sen JSON formatında yanıt veren bir gıda analizi asistanısın."
                    },
                    {
                        "role": "user",
                        "content": prompt
                    }
                ],
                model=self.model,
                temperature=0.1, # Daha tutarlı yanıtlar için düşük sıcaklık
                response_format={"type": "json_object"}
            )

            response_content = chat_completion.choices[0].message.content
            result = json.loads(response_content)
            
            # Risk seviyesine göre boolean flagleri ayarla
            result["gluten_found"] = result["risk_level"] == "dangerous"
            result["cross_contamination_risk"] = result["risk_level"] == "risky"
            
            logger.info(f"✅ AI Analizi Tamamlandı: {result['risk_level']}")
            return result

        except Exception as e:
            logger.error(f"❌ AI Analiz Hatası: {str(e)}")
            return self._fallback_analysis(text)

    def analyze_ingredients(self, ingredients_list: List[str]) -> Dict[str, Any]:
        """Liste halindeki malzemeleri analiz et"""
        text = ", ".join(ingredients_list)
        return self.analyze_text(text)

    def calculate_risk_score(self, analysis_result: Dict[str, Any]) -> float:
        """Risk seviyesine göre 0-1 arası puan"""
        levels = {"safe": 0.0, "risky": 0.5, "dangerous": 1.0}
        return levels.get(analysis_result.get("risk_level", "risky"), 0.5)

    def _fallback_analysis(self, text: str) -> Dict[str, Any]:
        """Yedek basit analiz (AI çalışmazsa)"""
        text_lower = text.lower() if text else ""
        dangerous = ["buğday", "arpa", "çavdar", "malt", "gluten"]
        risky = ["yulaf", "nişasta", "eser miktarda"]
        
        found_dangerous = [k for k in dangerous if k in text_lower]
        found_risky = [k for k in risky if k in text_lower]
        
        if found_dangerous:
            level = "dangerous"
            expl = f"Gluten kaynağı tespit edildi: {', '.join(found_dangerous)}"
        elif found_risky:
            level = "risky"
            expl = f"Riskli bileşenler var: {', '.join(found_risky)}"
        else:
            level = "safe"
            expl = "Belirgin bir risk bulunamadı (Basit Analiz)."
            
        return {
            "risk_level": level,
            "explanation": expl,
            "detected_ingredients": [],
            "recommendations": ["AI servisi şu an kullanılamıyor, lütfen manuel kontrol edin."],
            "gluten_found": level == "dangerous",
            "cross_contamination_risk": level == "risky"
        }

# Singleton instance
nlp_analyzer = None

def get_nlp_analyzer() -> NLPAnalyzer:
    global nlp_analyzer
    if nlp_analyzer is None:
        nlp_analyzer = NLPAnalyzer()
    return nlp_analyzer