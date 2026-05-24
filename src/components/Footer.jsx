
function Footer() {

    const sections = [
        { title: 'Comprar e Saber Mais', links: ['iPhone 17 Pro', 'iPhone 17 Pro Max', 'Comparar modelos', 'Acessórios'] },
        { title: 'Especificações', links: ['Características técnicas', 'Câmera', 'Bateria', 'Display'] },
        { title: 'Suporte', links: ['Suporte ao iPhone', 'AppleCare+', 'iOS 26', 'Contato'] },
        { title: 'Apple', links: ['Sobre a Apple', 'Newsroom', 'Privacidade', 'Carreiras'] }
    ];
    const buttonLinks = [
        'Política de Privacidade',
        'Termos de uso',
        'Vendas'
    ]

    return (

        <footer className="bg-gray-900 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid md:grid-cols-4 gap-8 mb-5">
                    {sections.map((section, index) => (
                        <div key={index}>
                            <h4 className="font-semibold mb-4">{section.title}</h4>
                            <ul className="space-y-2 text-gray-400">
                                {section.links.map((link, linkIndex) => (
                                    <li key={linkIndex}>
                                        <a href="#" className="hover:text-white cursor-pointer">{link}</a>
                                    </li>
                                ))}
                            </ul>

                        </div>

                    ))}
                </div>

                <div className="border-t border-gray-800 pt-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-500">Copyright © 2026 Apple Inc. Todos os direitos reservados.</p>
                        <div className="flex gap-6 text-sm text-gray-400">{buttonLinks.map((buttonLink, buttonLinksIndex) => (
                            <a className="hover:text-white" href="#" key={buttonLinksIndex}>{buttonLink}</a>
                        ))}</div>
                    </div>
                    <p className="text-sm text-gray-500 mt-6 mb-3">Site criado por Renan Popp</p>
                </div>

            </div>

            <div className="flex flex-col items-center text-center border-t border-gray-800 pt-6">
                <a href="https://www.linkedin.com/in/renan-popp-da-rocha-92ab7b367/" target="_blank">
                    <h1 className="font-bold text-lg hover:scale-130 transition-all duration-300 cursor-pointer" >Renan Popp</h1>
                </a>
                <h2 className="mb-6 text-gray-400">Projetos versionados no GitHub e hospedados no Vercel.</h2>
            </div>
            
        </footer>

    )
}

export default Footer