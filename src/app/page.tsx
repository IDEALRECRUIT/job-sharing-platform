import { Search, Upload, Building2, Users, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur border-b">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <span className="font-bold text-xl text-gray-900">
            求人シェアリング
          </span>
          <nav className="flex items-center gap-4">
            <a
              href="/jobs"
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              求人検索
            </a>
            <a
              href="/company/jobs/upload"
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              求人アップロード
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <main>
        <section className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            求人シェアリング
            <br />
            <span className="text-blue-600">プラットフォーム</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            人材紹介会社向けの求人データベースシェアリングサービス。
            求人の掲載・検索・マッチングをワンストップで実現します。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/jobs"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Search className="h-5 w-5" />
              求人を検索する
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="/company/jobs/upload"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              <Upload className="h-5 w-5" />
              求人をアップロード
            </a>
          </div>
        </section>

        {/* Features */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-12">
            主な機能
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6 bg-white rounded-xl shadow-sm border">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Search className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">高度な検索機能</h3>
              <p className="text-sm text-gray-600">
                職種・勤務地・年収・雇用形態など多軸フィルタで最適な求人を素早く検索
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm border">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Upload className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">CSV/Excel一括登録</h3>
              <p className="text-sm text-gray-600">
                テンプレートに沿って入力するだけで大量の求人を一括で登録可能
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm border">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">マッチング支援</h3>
              <p className="text-sm text-gray-600">
                エージェントと求人企業をつなぎ、効率的な人材紹介を実現
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-gray-900 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto text-center">
              <div>
                <p className="text-3xl font-bold text-blue-400">30+</p>
                <p className="text-sm text-gray-400 mt-1">掲載求人数</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-green-400">5</p>
                <p className="text-sm text-gray-400 mt-1">登録企業</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-purple-400">3</p>
                <p className="text-sm text-gray-400 mt-1">登録エージェント</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-yellow-400">47</p>
                <p className="text-sm text-gray-400 mt-1">対応都道府県</p>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Links */}
        <section className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <a
              href="/company/jobs/upload"
              className="block p-6 bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow group"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Building2 className="h-5 w-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    企業向け求人アップロード
                  </h3>
                  <p className="text-sm text-gray-500">
                    CSV/Excelで求人を一括登録
                  </p>
                </div>
                <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
              </div>
            </a>
            <a
              href="/admin/jobs/upload"
              className="block p-6 bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow group"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Users className="h-5 w-5 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 group-hover:text-purple-600 transition-colors">
                    管理者向けアップロード
                  </h3>
                  <p className="text-sm text-gray-500">
                    任意の企業に対して求人を一括登録
                  </p>
                </div>
                <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-purple-600 transition-colors" />
              </div>
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white py-8">
        <div className="container mx-auto px-4 text-center text-sm text-gray-500">
          <p>求人シェアリングプラットフォーム MVP</p>
        </div>
      </footer>
    </div>
  );
}
