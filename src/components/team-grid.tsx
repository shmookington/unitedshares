"use client";

import Image from "next/image";

const directors = [
    { name: "Tarek Heda", role: "Group Vice President, Hospitality", image: "/assets/team/tarek-heda.png" },
    { name: "Ronny Desir", role: "Director of Finance", image: "/assets/team/ronny-desir.png" },
    { name: "Jose Estrella", role: "Director of Sales, Caribbean", image: "/assets/team/maria-sanchez.png" },
    { name: "Maria Sanchez", role: "Director of Marketing", image: "/assets/team/jose-estrella.png" },
    { name: "Roberto Serrano", role: "Director of Sales", image: "/assets/team/roberto-serrano.png" },
    { name: "Romulo Urraca", role: "Director, Procurement", image: "/assets/team/raul-soria.png" },
    { name: "Raul Soria", role: "Director of Sales, Central America", image: "/assets/team/romulo-urraca.png" },
    { name: "Jaime Rodriguez", role: "Director of Construction", image: "/assets/team/maritza-nio.png" },
];

const advisors = [
    { name: "Edward Belson", role: "Senior Property Advisor", image: "/assets/team/jaime-rodriguez.png" },
    { name: "Gloria Torres", role: "Senior Property Advisor", image: "/assets/team/keiara-lluberes.png" },
    { name: "Sammy Alanesi", role: "Property Advisor", image: "/assets/team/george-youssef.png" },
    { name: "George Youssef", role: "Property Advisor", image: "/assets/team/edward-belson.png" },
    { name: "Nicole Cambeilh", role: "Property Advisor", image: "/assets/team/monica-brandt.png" },
    { name: "Lilana Nino", role: "Property Advisor", image: "/assets/team/nicole-cambeilh.png" },
    { name: "Juna Santa", role: "Property Advisor", image: "/assets/team/lilana-nino.png" },
    { name: "Roxanne Henry", role: "Property Advisor", image: "/assets/team/sammy-alanesi.png" },
    { name: "Joy Arogundade", role: "Property Advisor", image: "/assets/team/gloria-torres.png" },
    { name: "Linda Lovitt", role: "Property Advisor", image: "/assets/team/linda-lovitt-real.png" },
    { name: "Lesley Ann Sanchez", role: "Property Advisor", image: "/assets/team/linda-lovitt.png" },
    { name: "Monica Brandt", role: "Property Advisor", image: "/assets/team/joy-arogundade.png" },
    { name: "Yaritza Martinez", role: "Property Advisor", image: "/assets/team/angelica-charles.png" },
    { name: "Mario Campo", role: "Property Advisor", image: "/assets/team/juna-santa.png" },
    { name: "Keiara Lluberes", role: "Property Advisor", image: "/assets/team/genesis-salazar.png" },
    { name: "Nadia Zamolodskaya", role: "Property Advisor", image: "/assets/team/nadia-zamolodskaya.png" },
    { name: "Seri Fernandez", role: "Property Advisor", image: "/assets/team/pablo-leger.png" },
    { name: "Ramzi Sinno", role: "Property Advisor", image: "/assets/team/roxanne-henry.png" },
    { name: "Pablo Leger", role: "Property Advisor", image: "/assets/team/yaritza-martinez.png" },
    { name: "Genesis Salazar", role: "Property Advisor", image: "/assets/team/ramzi-sinno.png" },
    { name: "Maritza Nio", role: "Property Advisor", image: "/assets/team/mario-campo.png" },
    { name: "Angelica Charles", role: "Property Advisor", image: "/assets/team/lesley-ann-sanchez.png" },
];

export default function TeamGrid() {
    return (
        <section className="py-24 bg-navy">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="text-center mb-16">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="h-[2px] w-10 bg-gold" />
                        <span className="text-gold tracking-widest uppercase text-xs font-semibold">The Team</span>
                        <div className="h-[2px] w-10 bg-gold" />
                    </div>
                    <h2 className="font-serif text-3xl md:text-5xl text-white mb-4">
                        Our Team
                    </h2>
                    <p className="text-white/50 text-base font-light max-w-xl mx-auto">
                        A world-class team of professionals dedicated to your real estate success.
                    </p>
                </div>

                {/* Directors Grid */}
                <div className="mb-16">
                    <h3 className="text-gold tracking-widest uppercase text-xs font-semibold mb-8 text-center">Directors & Vice Presidents</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                        {directors.map((member) => (
                            <div
                                key={member.name}
                                className="bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:bg-white/10 transition-all duration-300 group text-center"
                            >
                                {/* Headshot */}
                                <div className="relative w-full aspect-square overflow-hidden">
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                    />
                                </div>
                                <div className="p-4">
                                    <h4 className="font-sans text-sm font-medium text-white mb-1">{member.name}</h4>
                                    <p className="text-white/40 text-xs font-light">{member.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Advisors Grid */}
                <div>
                    <h3 className="text-white/40 tracking-widest uppercase text-xs font-medium mb-8 text-center">Property Advisors</h3>
                    <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-3">
                        {advisors.map((member) => (
                            <div
                                key={member.name}
                                className="bg-white/5 border border-white/8 rounded-lg overflow-hidden hover:bg-white/10 transition-all duration-300 text-center group"
                            >
                                {/* Headshot */}
                                <div className="relative w-full aspect-square overflow-hidden">
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                        sizes="(max-width: 640px) 33vw, (max-width: 1024px) 25vw, 20vw"
                                    />
                                </div>
                                <div className="p-3">
                                    <h4 className="font-sans text-xs font-medium text-white/80 mb-0.5">{member.name}</h4>
                                    <p className="text-white/30 text-[10px] font-light">{member.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
