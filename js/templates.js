export function renderHomePage() {
    return `
        <h2>Bem-vinda ao Vozes Femininas</h2>
        <p>Este é um espaço dedicado a celebrar e enaltecer o legado de mulheres brasileiras extraordinárias que, com sua força, talento e determinação, transformaram a história e continuam a inspirar novas gerações.</p>
        <p>Aqui, você encontrará perfis de personalidades incríveis que se destacaram na música, ciência, literatura e muitas outras áreas. Cada história é um lembrete do poder da voz feminina.</p>
        <p>Explore a seção "Perfis Inspiradores" para conhecer mais sobre elas e use a página "Indique uma Mulher" para nos ajudar a expandir esta galeria e homenagear ainda mais mulheres fantásticas.</p>
    `;
}

export function renderProfilesPage() {
    const profiles = [
        { 
            name: "Beth Carvalho", 
            field: "Música (Cantora e Compositora)", 
            bio: "Conhecida como a 'Madrinha do Samba', foi fundamental para revelar talentos como Zeca Pagodinho, Arlindo Cruz e o grupo Fundo de Quintal.",
            image: "images/beth.png"
        },
        { 
            name: "Nise da Silveira", 
            field: "Medicina (Psiquiatria)", 
            bio: "Revolucionou o tratamento psiquiátrico no Brasil, opondo-se a métodos agressivos e introduzindo a arteterapia e a interação com animais.",
            image: "images/nise.png"
        },
        { 
            name: "Carolina Maria de Jesus", 
            field: "Literatura (Escritora)", 
            bio: "Uma das primeiras e mais importantes escritoras negras do Brasil, autora do best-seller 'Quarto de Despejo: Diário de uma Favelada'.",
            image: "images/carolina.png"
        }
    ];

    return `
        <h2>Perfis Inspiradores</h2>
        <div class="profiles-list">
            ${profiles.map(profile => `
                <div class="profile-card">
                    <img src="${profile.image}" alt="Foto de ${profile.name}">
                    <h3>${profile.name}</h3>
                    <strong>Área:</strong> ${profile.field}<br>
                    <p>${profile.bio}</p>
                </div>
            `).join('')}
        </div>
    `;
}

export function renderNominatePage() {
    return `
        <h2>Indique uma Mulher</h2>
        <p>Conhece alguém que merece estar aqui? Preencha o formulário!</p>
        
        <form id="nominate-form" novalidate>
            <div class="form-group">
                <label for="name">Nome da Indicada:</label>
                <input type="text" id="name" name="name">
                <span class="error-message" id="name-error"></span>
            </div>
            
            <div class="form-group">
                <label for="field">Área de Atuação:</label>
                <input type="text" id="field" name="field">
                <span class="error-message" id="field-error"></span>
            </div>

            <div class="form-group">
                <label for="reason">Por que ela te inspira? (mín. 15 caracteres)</label>
                <textarea id="reason" name="reason" rows="4"></textarea>
                <span class="error-message" id="reason-error"></span>
            </div>
            
            <button type="submit">Enviar Indicação</button>
        </form>
    `;
}