import { AlertTriangle, Info } from "lucide-react";

export function LegalWarning() {
  return (
    <section className="space-y-4">
      {/* Legal Disclaimer */}
      <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-lg shadow-sm">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-amber-900 mb-2">⚠️ Yasal Uyarı</h3>
            <p className="text-amber-900 text-sm leading-relaxed">
              Bu uygulama <strong>danışmanlık amaçlıdır</strong> ve tıbbi tavsiye vermemektedir. 
              Verilen yanıtlar bilgilendirme amaçlıdır ve hatalı olabilir. 
              <strong> Kesin karar almadan önce lütfen ürün paketini kontrol edin ve şüphe durumunda üreticiyi arayın.</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Data Sources Warning */}
      <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg shadow-sm">
        <div className="flex items-start gap-3">
          <Info className="w-6 h-6 text-blue-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-blue-900 mb-2">📊 Veri Kaynakları Hakkında</h3>
            <p className="text-blue-900 text-sm leading-relaxed mb-2">
              Bu uygulama, ürün bilgilerini analiz etmek için aşağıdaki kaynaklardan yararlanmaktadır:
            </p>
            <ul className="list-disc list-inside text-blue-800 text-sm space-y-1 ml-1">
              <li><strong>Open Food Facts:</strong> Küresel açık gıda veri tabanı.</li>
              <li><strong>EAN Search:</strong> Barkod arama ve doğrulama servisi.</li>
            </ul>
            <p className="text-blue-900 text-xs mt-3 italic opacity-80">
              * Verilerin güncelliği ve doğruluğu ilgili kaynakların sorumluluğundadır.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
