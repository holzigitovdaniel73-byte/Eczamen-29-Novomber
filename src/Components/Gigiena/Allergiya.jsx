import React from 'react'
import "./Allergiya.scss"

function Allergiya() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 font-sans text-gray-800">
      <header className="max-w-5xl mx-auto p-6 flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-extrabold">Гигиена — основа здоровья</h1>
        <nav className="space-x-4 text-sm text-gray-600 hidden sm:block">
          <a href="#basics" className="hover:underline">Основания</a>
          <a href="#hands" className="hover:underline">Мыть руки</a>
          <a href="#oral" className="hover:underline">Гигиена полости рта</a>
          <a href="#care" className="hover:underline">Личный уход</a>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto p-6 space-y-8">
       
        <section className="bg-white shadow-md rounded-2xl p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 className="text-2xl font-bold mb-3">Гигиена — основная часть повседневной жизни</h2>
            <p className="text-gray-600 mb-4">Гигиена — это основные привычки по предотвращению инфекций, самоуважению и сохранению общего здоровья. На этом сайте ты можешь найти самые важные практики и полезные рекомендации.</p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>Правильное мытьё рук: предотвращение распространения болезни.</li>
              <li>Гигиена рта и зубов: профилактика инфекций и кариеса.</li>
              <li>Личная гигиена: одежда, чистота тела и обслуживание.</li>
            </ul>
          </div>
          <div className="rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center" style={{ height: 220 }}>
            <svg width="160" height="160" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-80">
              <path d="M12 2L15 8H9L12 2Z" stroke="#9CA3AF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4 22H20" stroke="#9CA3AF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M7 12H17" stroke="#9CA3AF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </section>

        {/* Sections */}
        <section id="basics" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="bg-white p-5 rounded-xl shadow-sm">
            <h3 className="font-semibold mb-2">Основная цель</h3>
            <p className="text-sm text-gray-600">Цель гигиены — защищать здоровье человека, снижать количество инфекций и, в целом, улучшать качество жизни.</p>
          </article>
          <article className="bg-white p-5 rounded-xl shadow-sm">
            <h3 className="font-semibold mb-2">Ежедневные привычки</h3>
            <p className="text-sm text-gray-600">Ежедневное мытьё рук, чистка зубов, смена одежды и другие простые привычки защищают от болезней.</p>
          </article>
          <article className="bg-white p-5 rounded-xl shadow-sm">
            <h3 className="font-semibold mb-2">Руководящие принципы</h3>
            <p className="text-sm text-gray-600">Чистота, регулярность, использование правильных продуктов и информированность — основные принципы.</p>
          </article>
        </section>

        <section id="hands" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold mb-3">Вымойте руки правильно</h3>
            <ol className="list-decimal pl-5 text-sm text-gray-700 space-y-2">
              <li>Смочи руки водой и добавь мыло.</li>
              <li>Промой пальцы, ладони и промежутки между пальцами в течение 20 секунд.</li>
              <li>Тщательно промойте водой, очистите и высушите.</li>
            </ol>
            <p className="text-xs text-gray-500 mt-3">(20 секунд считаются двумя звонками зуба)</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="font-semibold mb-3">В каких случаях нужно мыть руки, чтобы предотвратить болезнь</h3>
            <ul className="text-sm text-gray-700 list-disc pl-5 space-y-1">
              <li>Он ест до и после.</li>
              <li>После того как дадут дары или поранят.</li>
              <li>Желе, когда приходишь из общественных мест.</li>
            </ul>
          </div>
        </section>

        <section id="oral" className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="font-semibold mb-3">Гигиена рта и зубов</h3>
          <p className="text-sm text-gray-700 mb-3">Чистка зубов дважды в день и уход за промежутками между зубами снижает болезни полости рта.</p>
        </section>
      </main>
    </div>
  )
}

export default Allergiya

