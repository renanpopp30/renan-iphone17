import { useState } from "react";

function Colors() {

    const colors = [
        { id: 'blue', name: 'Titânio Azul', image: '/img/iphone17pro-color-blue.webp', colorClass: 'bg-blue-500' },
        { id: 'silver', name: 'Titânio Natural', image: '/img/iphone17pro-color-white.webp', colorClass: 'bg-gray-300' },
        { id: 'orange', name: 'Titânio Laranja', image: '/img/iphone17pro-color-orange.webp', colorClass: 'bg-orange-500' }

    ];
    const models = [
        { name: 'Pro Max', screen: '6.9 polegadas', storage: '256GB, 512GB ou 1TB', battery: '33h de vídeo', weight: '221g' },
        { name: 'Pro', screen: '6.3 polegadas', storage: '128GB, 256GB ou 512GB', battery: '29h de vídeo', weight: '199g' }


    ]

    const [selectedColor, setSelectedColor] = useState('orange')

    return (
        <section id="colors" className="bg-black py-20 px-8 mb-6">
            <div className="max-w-7xl mx-auto">

                <div className="text-center mb-2">
                    <h2 className="text-5xl mb:text-6xl font-bold mb-2">Escolha sua cor</h2>
                    <p className="text-xl text-gray-400">Quatro acabamentos em titânio lindos</p>
                </div>

                <div className="flex justify-center mb-2">
                    <div className="relative w-full max-w-3xl">
                        <div className="relative flex items-center justify-center min-h-[500px]">
                            <img src={colors.find(color => color.id === selectedColor).image} alt="iPhone 17" className="max-w-full max-h-[600px] mx-auto rounded-4xl" />
                        </div>

                        <div className="absolute bottom-8 left-0 right-0 text-center">
                            <div className="px-8 py-4 rounded-full backdrop-blur-md bg-black/30 inline-block">
                                <h3 className="text-2xl font-semibold">{colors.find(color => color.id === selectedColor).name}</h3>
                            </div>
                        </div>

                    </div>
                </div>

                <div className="flex justify-center items-center gap-4">
                    {colors.map( color => (
                        <button className={`relative transition-all duration-300`} key={color.id} onClick={() => setSelectedColor(color.id)}>
                            <div className={`w-16 h-16 rounded-full border-4 cursor-pointer ${color.colorClass} m-2 ${selectedColor === color.id ? 'border-white' : 'border-gray-600'}`}></div>
                        </button>
                    ))}

                </div>

                <div className="grid gap-8 mt-20 grid-cols-2">
                    {models.map( (model, index) => (
                        <div key={index} className="bg-gradient-to-br from-gray-900 to-transparent rounded-3xl p-8 border border-gray-800">
                            <div className="text-4xl mb-4">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#155dfc " stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-smartphone-icon lucide-smartphone"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>
                            </div>
                            <h3 className="text-2xl font-bold mb-3">iPhone {model.name}</h3>
                            <p className="text-gray-400 mb-4">{model.screen}</p>
                            <ul className="space-y-2 text-gray-300">
                                <li>{model.storage}</li>
                                <li>{model.battery}</li>
                                <li>{model.weight}</li>
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-16">
                    <a href="https://www.linkedin.com/in/renan-popp-da-rocha-92ab7b367" target="_blank">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-medium tracking-all duration-300 hover:scale-110 shadow-lg shadow-blue-500/50 cursor-pointer mb-3">
                            Compre agora á partir de R$ 9.955,00
                        </button>
                    </a>
                    <p>Ou em até 12x de R$ 994,92 sem juros</p>
                </div>


                
            </div>

        </section>

    )

}

export default Colors