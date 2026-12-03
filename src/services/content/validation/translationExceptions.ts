const TRANSLATION_EXCEPTIONS: Record<string, string[]> = {
    "location.city": ["São José dos Campos"],
    "location.region": ["SP"],
    "location.detail": ["Híbrido"],
    "items[].title": [
        "Maps",
        "MNIST Classifier",
        "Player Profile Clustering",
        "Conversor de Unidades",
        "Informática",
        "ProconChat Jacareí",
        "claude-kit",
        "Covidinho",
        "CallNet",
        "VitalU",
        "Azimuth",
        "Kicker IQ"
    ],
    "items[].organization": [
        "InCicle",
        "Poliedro Educação",
        "Fatec Jacareí",
        "Etec – Escola Técnica Estadual Professora Ilza Nascimento Pintus (São José dos Campos)",
        "Expro",
        "Microcamp São José dos Campos"
    ],
    "items[].details[]": ["200 horas", "Híbrido"],
    "items[].disciplines[]": ["Ética"],
    "items[].certificates[].issuer": ["Expro", "Microcamp"],
    "items[].role": ["Full stack", "Frontend", "Full stack + IA", "Machine Learning"],
    "items[].duration": ["13 meses", "4 meses", "3 meses", "2 meses", "2 semanas", "1 semana"]
}

export default TRANSLATION_EXCEPTIONS
