import pic1 from "./pic1.png"
import pic2 from "./pic2.png"
import pic3 from "./pic3.png"

export function Page() {
  return (
    <main className="min-h-screen bg-gray-100 text-gray-900">
      <div className="max-w-3xl mx-auto px-6 py-12">

        {/* タイトル */}
        <h1 className="text-4xl font-bold mb-4">岩山市</h1>
        <p className="text-lg text-gray-700 mb-8">
          二島サーバー 岩山市の公式ページです
        </p>

        {/* 横スクロール画像ギャラリー */}
        <div className="overflow-x-auto whitespace-nowrap mb-10 pb-2">
          <div className="flex gap-4">
            <img
              src={pic1}
              alt="岩山市の風景1"
              className="w-80 aspect-video object-cover rounded-lg inline-block"
            />
            <img
              src={pic2}
              alt="岩山市の風景2"
              className="w-80 aspect-video object-cover rounded-lg inline-block"
            />
            <img
              src={pic3}
              alt="岩山市の風景3"
              className="w-80 aspect-video object-cover rounded-lg inline-block"
            />
          </div>
        </div>

        {/* セクション：岩山市とは */}
        <h2 className="text-2xl font-semibold mb-4">岩山市とは</h2>

        <p className="text-gray-700 leading-relaxed space-y-4">
          <span className="block">
            岩山市は、F市長が中心となって都市の大部分を整備し、計画的に発展してきた近代都市です。
          </span>
          <span className="block">
            交通・商業・住宅エリアが効率的に配置され、住みやすさと利便性を重視した都市設計が行われています。
          </span>
          <span className="block">
            また、建設を独占的かつ一元的に進めることで街全体の統一感が保たれ、美しい景観と整ったインフラが魅力となっています。
          </span>
        </p>

      </div>
    </main>
  );
}
