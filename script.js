const screen = document.querySelector("#screen");
const scale = ["É exatamente assim", "Acontece bastante", "Às vezes", "Não é assim"];
const points = [3, 2, 1, 0];

const questions = [
    { axis: "arquetipo", type: "A Salvadora", text: "Eu pesquiso, dou conselhos e faço o trabalho mental dobrado quando sinto que há um problema a ser resolvido na relação." },
    { axis: "arquetipo", type: "A Salvadora", text: "Quando não tem nada para resolver com ele, eu me sinto vazia e sem objetivo, e começo a remexer no passado para tentar resolver alguma lacuna." },
    { axis: "arquetipo", type: "A Silenciosa", text: "Eu escondo o meu desconforto duvidando do meu próprio sentimento, preferindo que eu esteja errada em vez do meu parceiro, para não precisar verbalizar." },
    { axis: "arquetipo", type: "A Silenciosa", text: "Eu guardo o que me incomoda e depois fico fragilizada sem saber explicar por quê." },
    { axis: "arquetipo", type: "A Perdoadora", text: "Eu já perdoei coisas que tinha prometido a mim mesma que não ia perdoar, porque dessa vez ele pediu desculpas e eu quis acreditar que ele ia mudar." },
    { axis: "arquetipo", type: "A Perdoadora", text: "Quando eu me magoo, ou me exalto, eu me cobro por não ter tido mais paciência e me sinto culpada." },
    { axis: "arquetipo", type: "A Vigilante", text: "Eu confiro o celular, o horário ou as redes sociais dele." },
    { axis: "arquetipo", type: "A Vigilante", text: "Quando está tudo bem, eu sinto que a qualquer momento algo ruim vai acontecer, e depois que esse algo acontece eu me sinto estranhamente aliviada." },
    { axis: "arquetipo", type: "A Idealizadora", text: "Eu volto nas fotos e nas mensagens do começo." },
    { axis: "arquetipo", type: "A Idealizadora", text: "Eu sinto mais falta de como o meu parceiro era no início do que de como a relação é hoje." },
    { axis: "parceiro", type: "O Chantagista", text: "Ele ameaça ir embora quando não consegue o que quer, e tem o hábito de me recompensar quando eu faço o que ele deseja." },
    { axis: "parceiro", type: "O Chantagista", text: "Eu me sinto em dívida com ele o tempo todo." },
    { axis: "parceiro", type: "O Explosivo", text: "O meu parceiro grita, bate a porta ou joga alguma coisa quando se irrita." },
    { axis: "parceiro", type: "O Explosivo", text: "Eu prefiro medir tudo o que eu falo a dar a ele a chance de se exaltar." },
    { axis: "parceiro", type: "O Vitimista", text: "Em qualquer briga, no fim quem está sofrendo é ele." },
    { axis: "parceiro", type: "O Vitimista", text: "Eu me sinto cruel quando coloco um limite com ele." },
    { axis: "parceiro", type: "O Misto", text: "Num dia ele é carinhoso e no outro é frio, sem nada ter acontecido." },
    { axis: "parceiro", type: "O Misto", text: "Coisas que nunca incomodaram o meu parceiro, num dia aleatório, começam a ser um problema." },
    { axis: "dependencia", type: "Clareza", text: "Eu já pesquisei sobre relacionamento narcisista para tentar entender se é isso que eu estou vivendo." },
    { axis: "dependencia", type: "Clareza", text: "Eu fico entre achar que ele é terrível e achar que o problema sou eu, e mudo de opinião no mesmo dia." },
    { axis: "dependencia", type: "Clareza", text: "Eu já pensei: será que eu estou exagerando?" },
    { axis: "dependencia", type: "Encerramento", text: "Eu refaço discussões antigas na minha cabeça." },
    { axis: "dependencia", type: "Encerramento", text: "Eu sinto um ódio mortal e uma paixão acalorada pelo meu parceiro no mesmo dia." },
    { axis: "dependencia", type: "Encerramento", text: "Eu não consigo ficar em paz porque preciso que ele reconheça o que fez." },
    { axis: "dependencia", type: "Identidade", text: "Eu ainda não voltei a fazer as coisas que eu fazia antes dele." },
    { axis: "dependencia", type: "Identidade", text: "Tempo livre me dá um incômodo, principalmente no fim de semana." },
    { axis: "dependencia", type: "Identidade", text: "Se me perguntam do que eu gosto, eu não tenho tanta certeza mais." },
    { axis: "dependencia", type: "Sustentação", text: "Eu melhoro por umas semanas e depois volto para o mesmo lugar." },
    { axis: "dependencia", type: "Sustentação", text: "Depois de um tempo sozinha com isso, eu vou afrouxando o que eu tinha decidido." },
    { axis: "dependencia", type: "Sustentação", text: "Eu já coloquei um limite com ele e deixei esse limite cair depois." },
    { axis: "dependencia", type: "Amparo", text: "Eu começo a fazer coisas para resolver a relação, mas sempre volto atrás." },
    { axis: "dependencia", type: "Amparo", text: "Quando encaro a possibilidade de ir embora, eu me sinto mais indecisa." },
    { axis: "dependencia", type: "Amparo", text: "Quando converso com alguém sobre terminar e essa pessoa me incentiva, eu me sinto mais inspirada que o normal." }
];

const reflection = [
    "Se você pudesse, gostaria de voltar no tempo e nunca ter conhecido o seu parceiro?",
    "Se amanhã você acordasse e ele fosse embora, você se sentiria mais aliviada ou mais desesperada?",
    "Você gostaria de ajuda para resolver o que ainda te prende a ele?"
];

const profileNames = ["A Salvadora", "A Silenciosa", "A Perdoadora", "A Vigilante", "A Idealizadora"];
const partnerNames = ["O Chantagista", "O Explosivo", "O Vitimista", "O Misto"];
const depNames = ["Clareza", "Encerramento", "Identidade", "Sustentação", "Amparo"];

const answers = {};
const reflections = {};
let quizQuestions = [];
const quizEndpoint = "https://criadordigital-n8n-editor.bbw7sv.easypanel.host/webhook/quiz-claudia-dem-tipificacao-v1";
const progressEndpoint = "https://criadordigital-n8n-editor.bbw7sv.easypanel.host/webhook/quiz-claudia-dem-progresso-v1";
let submissionId = null;
let startedAt = null;
let trackingConsent = false;

let contactData = {
    name: "",
    email: "",
    phone: ""
};
const sentMilestones = new Set();

function newSubmissionId() {
    return `quiz-${crypto.randomUUID()}`;
}

function trackProgress(stage, answered) {
    if (!trackingConsent || sentMilestones.has(stage)) return;
    sentMilestones.add(stage);
    fetch(progressEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ submission_id: submissionId, stage, answered, total: 36, started_at: startedAt, consent: true }),
        keepalive: true
    }).catch(() => {});
}

function submissionPayload() {
    const scored = {};

    quizQuestions.forEach((question, index) => {
        if (question.axis === "reflexao") return;

        const number = questions.indexOf(question) + 1;

        scored[`q${String(number).padStart(2, "0")}`] =
            points[answers[index]];
    });

    return {
        submission_id: submissionId,
        consent: trackingConsent,

        contact: {
            name: contactData.name,
            email: contactData.email,
            phone: contactData.phone
        },

        answers: scored,

        reflections: {
            q34: reflections[33],
            q35: reflections[34],
            q36: reflections[35]
        }
    };
}
async function submitQuiz() {
    const response = await fetch(quizEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submissionPayload())
    });
    if (!response.ok) throw new Error("Não foi possível registrar suas respostas.");
    const result = await response.json();
    if (!result.ok) throw new Error("Não foi possível calcular o resultado.");
    return result;
}

function shuffleAxis(list) {
    const remaining = [...list];
    const result = [];

    while (remaining.length) {
        const candidates = remaining.filter(item =>
            item.type !== result[result.length - 1]?.type
        );

        const pool = candidates.length ? candidates : remaining;
        const chosen = pool[Math.floor(Math.random() * pool.length)];

        result.push(chosen);
        remaining.splice(remaining.indexOf(chosen), 1);
    }

    return result;
}

function makeQuestions() {
    const a = shuffleAxis(questions.filter(q => q.axis === "arquetipo"));
    const b = shuffleAxis(questions.filter(q => q.axis === "parceiro"));
    const c = shuffleAxis(questions.filter(q => q.axis === "dependencia"));

    return [
        ...a,
        ...b,
        ...c,
        ...reflection.map((text, i) => ({
            axis: "reflexao",
            type: "reflexao",
            text,
            id: 34 + i
        }))
    ];
}

function start() {
    trackingConsent = document.querySelector("#consent")?.checked ?? trackingConsent;
    if (!trackingConsent) return;
    submissionId = newSubmissionId();
    startedAt = new Date().toISOString();
    sentMilestones.clear();
    Object.keys(answers).forEach(key => delete answers[key]);
    Object.keys(reflections).forEach(key => delete reflections[key]);
    quizQuestions = makeQuestions();
    renderAllQuestions();
    trackProgress("iniciado", 0);
}


function renderAllQuestions() {
    const ratingQuestions = quizQuestions.filter(q => q.axis !== "reflexao");
    const reflectionQuestions = quizQuestions.filter(q => q.axis === "reflexao");

    screen.innerHTML = `
        <div class="panel">

            <div class="progress-wrap">
                <div class="progress-label">
                    <span>QUESTIONÁRIO COMPLETO</span>
                    <span>36 PERGUNTAS NO TOTAL</span>
                </div>

                <div class="progress">
                    <div class="progress-fill" id="answersProgress"></div>
                </div>
            </div>

            <form id="quizForm">

                ${ratingQuestions.map((q, index) => `
                    <section class="question-block">

                        <h3 class="question">${index + 1}. ${q.text}</h3>

                        <div class="answers-list">
                            ${scale.map((label, i) => `
                                <button
                                    type="button"
                                    class="answer-option ${answers[index] === i ? "selected" : ""}"
                                    data-question="${index}"
                                    data-answer="${i}"
                                    aria-pressed="${answers[index] === i}"
                                >
                                    <span class="answer-radio"></span>
                                    <span>${label}</span>
                                </button>
                            `).join("")}
                        </div>

                    </section>
                `).join("")}

                <div class="questionnaire-section reflection-section">


                    ${reflectionQuestions.map((q, i) => {
                        const questionIndex = ratingQuestions.length + i;

                        return `
                            <section class="question-block reflection">

                                <h3 class="question">
                                    ${questionIndex + 1}. ${q.text}
                                </h3>

                                <textarea
                                    data-reflection="${questionIndex}"
                                    placeholder="Sua resposta..."
                                    required
                                >${reflections[questionIndex] || ""}</textarea>

                            </section>
                        `;
                    }).join("")}

                </div>

                <p class="notice" id="formNotice">
                    Responda às 36 perguntas para concluir o teste.
                </p>

                <div class="actions">
                    <button
                        type="submit"
                        class="primary"
                        id="finishQuiz"
                        disabled
                    >
                        FINALIZAR TESTE
                    </button>
                </div>

            </form>
        </div>
    `;

    screen.querySelectorAll("[data-answer]").forEach(button => {

        button.addEventListener("click", () => {

            const questionIndex = Number(button.dataset.question);
            const answerIndex = Number(button.dataset.answer);

            answers[questionIndex] = answerIndex;

            const questionBlock = button.closest(".question-block");

            questionBlock.querySelectorAll("[data-answer]").forEach(option => {

                const selected =
                    Number(option.dataset.answer) === answerIndex;

                option.classList.toggle("selected", selected);

                option.setAttribute(
                    "aria-pressed",
                    String(selected)
                );
            });

            updateQuestionnaireStatus();
        });

    });

    screen.querySelectorAll("[data-reflection]").forEach(textarea => {

        textarea.addEventListener("input", () => {

            reflections[Number(textarea.dataset.reflection)] =
                textarea.value;

            updateQuestionnaireStatus();
        });

    });

    screen.querySelector("#quizForm").addEventListener("submit", async event => {

        event.preventDefault();

        if (!isQuestionnaireComplete()) {
            updateQuestionnaireStatus(true);
            return;
        }

        const button = screen.querySelector("#finishQuiz");
        const notice = screen.querySelector("#formNotice");
        button.disabled = true;
        notice.textContent = "Calculando seu resultado...";
        let result;
        try {
            result = await submitQuiz();
        } catch (error) {
            notice.textContent = "Não foi possível concluir agora. Tente novamente em instantes.";
            button.disabled = false;
            return;
        }

        await showResults(result);
        trackProgress("concluido", 36);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    updateQuestionnaireStatus();
}




function updateQuestionnaireStatus(showWarning = false) {

    const totalQuestions = quizQuestions.length;
    let totalAnswered = 0;

    quizQuestions.forEach((question, index) => {

        if (question.axis === "reflexao") {

            if (
                reflections[index] &&
                reflections[index].trim().length > 0
            ) {
                totalAnswered++;
            }

        } else {

            if (answers[index] !== undefined) {
                totalAnswered++;
            }

        }

    });

    const remaining = totalQuestions - totalAnswered;
    if (totalAnswered >= 9) trackProgress("25", 9);
    if (totalAnswered >= 18) trackProgress("50", 18);
    if (totalAnswered >= 27) trackProgress("75", 27);

    const progress = screen.querySelector("#answersProgress");
    const counter = screen.querySelector("#remainingCount");
    const finishButton = screen.querySelector("#finishQuiz");
    const notice = screen.querySelector("#formNotice");

    // Atualiza a barra de progresso
    if (progress) {
        progress.style.width =
            `${(totalAnswered / totalQuestions) * 100}%`;
    }

    // Atualiza o contador
    if (counter) {
        counter.textContent = `${remaining} ${
            remaining === 1
                ? "pergunta restante"
                : "perguntas restantes"
        }`;
    }

    // Libera a finalização
    if (finishButton) {
        finishButton.disabled = !isQuestionnaireComplete();
    }

    // Atualiza a mensagem
    if (notice) {

        if (isQuestionnaireComplete()) {

            notice.textContent =
                "Tudo preenchido! Você já pode finalizar o teste.";

        } else if (showWarning) {

            notice.textContent =
                "Ainda faltam respostas. Preencha todas as perguntas para ver seu resultado.";

        } else {

            notice.textContent =
                `${totalAnswered} de ${totalQuestions} respostas preenchidas.`;

        }
    }
}




function isQuestionnaireComplete() {
    const ratingCount = quizQuestions.filter(q => q.axis !== "reflexao").length;
    const reflectionCount = quizQuestions.filter(q => q.axis === "reflexao").length;

    const allRatingsAnswered = Array.from(
        { length: ratingCount },
        (_, index) => answers[index] !== undefined
    ).every(Boolean);

    const allReflectionsAnswered = Array.from(
        { length: reflectionCount },
        (_, index) => {
            const value = reflections[ratingCount + index];
            return typeof value === "string" && value.trim().length > 0;
        }
    ).every(Boolean);

    return allRatingsAnswered && allReflectionsAnswered;
}

function updateQuestionnaireStatus(showWarning = false) {
    const ratingCount = quizQuestions.filter(q => q.axis !== "reflexao").length;

    const answeredRatings = Object.keys(answers).filter(key =>
        Number(key) < ratingCount && answers[key] !== undefined
    ).length;

    const answeredReflections = Object.keys(reflections).filter(key =>
        Number(key) >= ratingCount && reflections[key].trim().length > 0
    ).length;

    const totalAnswered = answeredRatings + answeredReflections;

    const progress = screen.querySelector("#answersProgress");
    const finishButton = screen.querySelector("#finishQuiz");
    const notice = screen.querySelector("#formNotice");

    if (progress) {
        progress.style.width = `${(totalAnswered / quizQuestions.length) * 100}%`;
    }

    if (finishButton) {
        finishButton.disabled = !isQuestionnaireComplete();
    }

    if (notice) {
        if (isQuestionnaireComplete()) {
            notice.textContent = "Tudo preenchido! Você já pode finalizar o teste.";
        } else if (showWarning) {
            notice.textContent = "Ainda faltam respostas. Preencha todas as perguntas para ver seu resultado.";
        } else {
            notice.textContent = `${totalAnswered} de ${quizQuestions.length} respostas preenchidas.`;
        }
    }
}

function getAxisResult(axis, names) {
    const scores = Object.fromEntries(names.map(name => [name, 0]));
    const possible = Object.fromEntries(names.map(name => [name, 0]));

    quizQuestions.forEach((question, index) => {
        if (question.axis === axis) {
            scores[question.type] += points[answers[index]];
            possible[question.type] += 3;
        }
    });

    const results = names.map(name => ({
        name,
        score: scores[name],
        possible: possible[name],
        pct: possible[name] ? scores[name] / possible[name] : 0
    }));

    return results.sort((a, b) => b.pct - a.pct);
}

const profileCopy = {
    "A Salvadora": `Você é aquela que a amiga liga às onze da noite.

Não é só com ele. É com a sua mãe, com a sua irmã, no trabalho. Alguma coisa quebra e procuram você. Você escuta, pesquisa, liga para alguém que conhece alguém, organiza. E resolve. Faz isso há tanto tempo que já virou parte do seu nome.

Tem gente que acha isso ingenuidade. É capacidade. Você olha para uma pessoa e vê o que ela daria conta de ser, e muita gente virou coisa melhor porque você apostou primeiro. Você não larga ninguém no meio do caminho.

Só que esse cuidado todo é de mão única. Você sabe o que o seu parceiro precisa antes dele saber, e não sabe o que você precisa. Já faz um tempo que não sabe. Quando alguém depende de você, você se sente no lugar certo, e é por isso que você acaba escolhendo quem está mal em vez de quem está bem. Com quem está bem você não sabe muito bem o que fazer.

O que mais pesa é a conta que você faz no fim. Se ele não melhorou, foi você que não deu conta. Você se esgota, não sobra nada para você, e ainda fica com a sensação de que tinha como ter feito mais.`,

    "A Silenciosa": `As pessoas te acham tranquila.

Você entra numa sala e já sabe quem brigou. Percebe o clima antes de qualquer um, e porque percebe, você se ajusta: muda de assunto na hora certa, baixa a bola, segura a sua parte. Nunca é você que causa problema. Em casa, no trabalho, com a família, você é sempre a parte fácil.

Isso te deu paciência e uma leitura de gente que pouca gente tem. Você não precisa que falem para entender.

Mas em algum momento você fez uma conta e viu que dizer o que te incomoda sai mais caro do que engolir. Então engoliu. E o seu jeito de engolir é específico: você não finge que está tudo bem, você se convence de que está. Duvida do que você sentiu. Acha que entendeu errado, que foi sensível demais, que não era para tanto. Porque se não foi você que entendeu errado, vai ter que falar com ele.

Isso não vai embora. Fica guardado e vai saindo em cansaço sem explicação. Um gosto que você deixou de ter. Uma amiga que você parou de ver. Uma vontade que você não comentou com ninguém. E um dia alguém pergunta do que você gosta e você fica uns segundos sem resposta.`,

    "A Perdoadora": `Você é leal de um jeito que quase não existe mais.

Quando você gosta de alguém, você fica. Fase ruim, erro, briga feia, você aguenta e dá outra chance. Para você ninguém deve ser resumido ao pior dia, e você vive assim, não é só discurso.

A parte difícil é que você perdoa antes de acontecer qualquer mudança. Ele pede desculpa e para você já valeu, porque você quer que seja verdade. Aí o mesmo limite é quebrado de novo, e você perdoa de novo. Você já perdoou coisa que tinha jurado para si mesma que não ia perdoar.

E a régua é diferente. Quando o seu parceiro erra, você entende o contexto dele. Quando você erra, ou se exalta, ou perde a paciência, você se cobra. Sai da briga achando que devia ter sido mais calma, inclusive nas vezes em que não foi você que começou.

Você defende ele na frente da sua família e guarda a mágoa para você. A conta cresce sem ninguém ver. E quando pensa em se afastar, vem culpa, como se sair fosse uma maldade sua.`,

    "A Vigilante": `Você repara em tudo.

O tom de voz que mudou. A resposta que demorou dez minutos a mais. A frase dele que não fechou direito. Você junta essas coisas e chega na conclusão antes de todo mundo, e quase nunca erra. É por isso que você confia nisso. Te enganar é difícil.

O preço é que não tem hora de desligar. Dia bom é o que te cansa mais. Quando está calmo, você fica esperando. E quando acontece alguma coisa ruim vem até um alívio, porque pelo menos agora você sabe. Esse alívio é a parte que devia te preocupar, porque quer dizer que nem na calma você descansa.

Às vezes a ansiedade se veste de intuição e nem você consegue separar as duas. Briga por medo e não por fato. Confere, se arrepende de ter conferido, promete que não confere mais, e confere. Você não é desconfiada por natureza. Em algum momento você levou um susto grande, e desde então abaixar a guarda passou a ser a mesma coisa que ficar exposta.`,

    "A Idealizadora": `Você vai com tudo.

Quando acredita numa coisa, você entra inteira. Tem imaginação, enxerga beleza em detalhe que ninguém nota, e vê o futuro com uma nitidez que faz ele parecer logo ali. Quem convive com você sente isso e gosta de estar perto.

O problema é que a sua imaginação ganha da realidade. Você se apaixona pelo homem que você consegue ver ali dentro, e continua investindo nele depois que a vida já mostrou outra coisa. Os sinais chegam claros e você arruma uma explicação para cada um, porque enxergar significa perder o que você imaginou.

Aí você fica morando no começo. Volta nas fotos, relê mensagem de três anos atrás, lembra de como o seu parceiro era. Sente mais falta daqueles primeiros meses do que de todo o tempo que veio depois. E enquanto você espera ele voltar a ser aquele, um ciclo que já terminou continua aberto.`
};

const dependencyCopy = {
    "Clareza": `Você já pesquisou. Mais de uma vez, de madrugada.

Digitou no Google alguma variação de "será que meu relacionamento é abusivo". Leu, se reconheceu em parte, e fechou o celular sem conclusão nenhuma. Porque sempre tem uma parte que não encaixa, e aquela parte é suficiente para você pensar que talvez não seja isso.

Num dia você tem certeza de que ele passou do limite. No dia seguinte você lembra das coisas boas e pensa que foi você que dramatizou. As duas versões convivem na sua cabeça, e nenhuma ganha.

O que te deixa parada não é falta de informação. É que informação solta não serve. Você já leu de tudo e continua sem saber dizer, em uma frase, o que exatamente está errado. E ninguém consegue decidir sobre uma coisa que não consegue nomear.

Ler sobre o assunto é uma coisa. Se ver mapeada é outra.`,

    "Encerramento": `Por fora, está resolvido.

Você trabalha, dorme, ri, faz plano para o ano que vem. E tem uma discussão de anos atrás que você refaz na cabeça, sempre com uma resposta melhor do que a que você deu na hora.

Você sente um ódio mortal e uma paixão acalorada pelo mesmo homem, às vezes no mesmo dia, e isso te dá vergonha. Você acha que já devia ter superado.

O que mantém isso aberto é uma condição que você nem sabe que colocou: você precisa que ele reconheça o que fez. Enquanto for o reconhecimento dele que fecha a história, ela não fecha, porque ele não vai dar.

A chave do fim ficou com ele. E enquanto estiver com ele, não é você que marca a data.`,

    "Identidade": `Te perguntam do que você gosta e você trava.

Ninguém avisa dessa parte. Você sai da relação achando que o vazio vai junto com ele, e o vazio fica. Não é saudade dele. É que você passou anos decidindo em função do humor do seu parceiro e perdeu o costume de querer alguma coisa por conta.

Fim de semana livre te incomoda. As coisas que você fazia antes dele você ainda não retomou, e quando pensa em retomar parece roupa de outra pessoa.

Você está livre e sem referência ao mesmo tempo. Isso costuma ser confundido com falta de propósito. É mais simples que isso: falta critério, e critério dá para reconstruir.`,

    "Sustentação": `Você já conseguiu antes. É isso que mais incomoda.

Teve um mês em que você estava firme. Colocou limite com ele, se segurou, dormiu em paz. Você sabe que dá, porque você já fez. E depois foi afrouxando, sem data, sem decisão, sem um acontecimento que explique. Um dia você olhou em volta e estava no mesmo lugar de antes.

O que acontece é que o que você decidiu não se mantém no silêncio. Enquanto você está falando sobre isso com alguém, você segura. Quando passa um tempo sem falar, vai cedendo um pouco por semana, e cada centímetro parece pequeno na hora.

Você não precisa aprender de novo o que já aprendeu. Precisa de um lugar onde o assunto não acabe, com mulheres vivendo o mesmo, para você não ser a única sustentando sozinha.`,

    "Amparo": `Você já decidiu. Umas quantas vezes.

Juntou força, falou com alguém, planejou, e depois voltou atrás. Não foi falta de clareza. Você sabe exatamente o que está acontecendo com você, provavelmente melhor que todo mundo em volta.

O que acontece é que a decisão não para em pé sozinha. Ela depende de quem está perto naquele dia. Você conversa com uma amiga que te incentiva e sente uma força que não tinha de manhã. A conversa acaba e a força vai com ela. No dia seguinte você já está achando que foi exagero seu.

E quando você encara de verdade a possibilidade de sair, não fica mais claro. Fica mais embaçado. Ficam duas certezas contrárias na sua cabeça e nenhuma das duas chega até a noite.

Ler mais sobre o assunto não resolve, porque você já leu. O que falta é alguém do lado durante o caminho todo, e não só no domingo em que você teve coragem de falar.`
};

const partnerCopy = {
    "O Chantagista": `COMO ELE é

Ele consegue o que quer pela culpa. Não grita, nem precisa. A pressão dele é baixa e não para, e funciona porque você cede antes de virar briga.

COMO ELE PARECIA NO COMEÇO

Nenhum homem nunca tinha se interessado tanto por você. Ele queria saber de tudo, lembrava do que você tinha falado, fazia coisa que nem namorado de novela faz. Dava presente, dava tempo, dava atenção. Sua mãe gostou dele. Suas amigas falaram que você deu sorte. E naquele momento não tinha nada de errado nisso, era bom e era verdade.

A SOMBRA

Com o tempo, tudo que ele deu virou dívida. Ele cobra gratidão pelo que fez, traz os seus erros de três anos atrás para a discussão de hoje, ameaça ir embora quando não consegue o que quer. E quando você cede, ele volta a ser bom: atencioso, leve, do jeito que era no início. É esse vai e vem que prende. Separados, a cobrança e o prêmio não segurariam ninguém.

Você passa a calcular se vale a pena dizer não, e depois de um tempo para de dizer. Chega num ponto em que você já não sabe se o seu limite é legítimo ou se você está sendo chata.`,

    "O Explosivo": `COMO ELE é

Ele usa a raiva para mandar. Grita, bate porta, joga coisa, intimida com o corpo e com o olhar. Depois vem a calma, o arrependimento e a promessa. E depois repete.

COMO ELE PARECIA NO COMEÇO

Ele sentia tudo forte, e isso parecia paixão. Falava o que pensava na hora, não ficava com joguinho, e depois de homem morno isso é um alívio. Era decidido. Brigava por você se precisasse. Você se sentiu protegida justamente pela força que depois virou o problema.

A SOMBRA

A força virou contra você. E na versão dele a culpa é sua, porque foi você que provocou.

O que isso faz em você é no corpo. Você mede a frase antes de falar, porque medir sai mais barato que arriscar. E o alerta não desliga nem nos dias bons, porque o seu corpo já aprendeu que dia bom não promete nada.`,

    "O Vitimista": `COMO ELE é

Ele é sempre o injustiçado. A briga começa por um motivo e termina com você pedindo desculpa.

COMO ELE PARECIA NO COMEÇO

Ele se abriu rápido. Contou da infância, do que deu errado na vida dele, de coisa que disse que nunca tinha contado para ninguém. Você se sentiu a primeira pessoa em quem ele confiou de verdade. Isso cria vínculo muito rápido, e num mundo de homens que não falam nada, ele parecia o sensível. Você quis cuidar. Qualquer mulher decente teria querido.

A SOMBRA

A dor dele nunca saiu do centro. Crítica virou prova de que ele é maltratado. Limite seu virou crueldade. Ele se fecha, ou chora, e aí o assunto deixa de ser o que você falou e passa a ser como ele ficou. A sua parte da história não teve lugar.

Você passou a cuidar do que o seu parceiro sentia em vez do que você sentia. Parou de reclamar porque reclamar já parecia ataque. E se sente cruel quando põe um limite, que é exatamente o que essa tática produz.`,

    "O Misto": `COMO ELE é

Ele alterna. Encantador num dia, frio no outro, vítima no seguinte, conforme o que funciona. Não tem como prever.

COMO ELE PARECIA NO COMEÇO

Foi o melhor começo de todos. Divertido, atento, surpreendente. Você contava para as amigas e elas queriam um igual. E tem a parte mais difícil: ele não parou de ter esses dias. A versão boa dele ainda aparece, e ela é verdadeira. É por isso que esse tipo é o mais difícil de largar. Você não inventou o homem bom. Você conviveu com ele.

A SOMBRA

Nada avisa qual versão vem. Coisa que nunca o incomodou, num dia qualquer, vira problema. Ele nega o que disse, diminui o que fez, e você sai da conversa sem saber mais o que foi real.

Esse vai e vem mantém você atenta, procurando o jeito certo de agir para trazer de volta a versão boa. O que isso cobra de você é a sua percepção. Você começa a desconfiar do que você mesma viu.`
};

const productCopy = {
    "Clareza": `Pelas suas respostas, o ponto onde você está travada agora é Clareza. Existe um material da Cláudia feito exatamente para esse ponto.

São 9 testes que mostram, um por um, o que pode estar te prendendo nessa relação e por que sair é tão difícil. Não é diagnóstico e não é mais um texto para ler. É você vendo o seu próprio padrão organizado na sua frente, que é o que falta para você conseguir nomear o que está acontecendo.`,

    "Encerramento": `Pelas suas respostas, o ponto onde você está travada agora é Encerramento. Existe um material da Cláudia feito exatamente para esse ponto.

É uma experiência conduzida pela Cláudia, gravada, própria para encerrar o vínculo com ele no plano simbólico. Tem data, tem condução e não depende de nada que o seu parceiro faça. Vêm dois áudios junto: um para ouvir depois do ritual e um para fortalecer o que vem a seguir.`,

    "Identidade": `Pelas suas respostas, o ponto onde você está travada agora é Identidade. Existe um material da Cláudia feito exatamente para esse ponto.

É um curso de resgate de identidade, com exercício prático. Você reconstrói quem você era antes dessa relação e volta a confiar na sua voz e nas suas escolhas. Pede participação sua, não é só assistir. E ao concluir, você recebe o bônus Mulher Restaurada, que é o passo seguinte.`,

    "Sustentação": `Pelas suas respostas, o ponto onde você está travada agora é Sustentação. Existe um material da Cláudia feito exatamente para esse ponto.

É um lugar que não acaba. Todo mês um tema novo, com teste inédito, áudio guiado, debate e um aulão ao vivo de até duas horas. O primeiro tema é Limites. Você entra quando quiser, tem acesso à biblioteca inteira, e cancela quando quiser. Serve justamente para você não ser a única sustentando sozinha o que você já decidiu.`,

    "Amparo": `Pelas suas respostas, o ponto onde você está travada agora é Amparo. Existe um material da Cláudia feito exatamente para esse ponto.

Você não precisa de mais informação, você já tem. Precisa de alguém conduzindo, semana a semana, com data de começo e de fim, e de outras mulheres passando pelo mesmo do seu lado. A mentoria é isso: oito encontros ao vivo com a Cláudia, exercício entre um encontro e outro, e um grupo de mulheres no mesmo ponto que você.`
};

const productNames = {
    "Clareza": "KIT 9 TESTES",
    "Encerramento": "DIVÓRCIO ENERGÉTICO",
    "Identidade": "DESVINCULAÇÃO NARCISISTA",
    "Sustentação": "COMUNIDADE",
    "Amparo": "MENTORIA BLINDAGEM EMOCIONAL"
};



const productLinks = {
    "Clareza": {
        real: null,
        dolar: null
    },

    "Encerramento": {
        real: "https://divorcioenergetico.claudiadem.online",
        dolar: "https://meudivorcioenergetico.claudiadem.online"
    },

    "Identidade": {
        real: "https://thaiselianee.github.io/Pagina-de-Vendas---Desvinculacao-Narcisista/",
        dolar: "https://thaiselianee.github.io/Pagina-de-Vendas---Desvinculacao-Narcisista---DOLAR/"
    },

    "Sustentação": {
        real: "https://thaiselianee.github.io/Pagina-de-Vendas---Comunidade/",
        dolar: "https://thaiselianee.github.io/Pagina-de-Vendas---Comunidade/"
    },

    "Amparo": {
        real: null,
        dolar: null
    }
};

const productColors = {
    "Clareza": "clareza",
    "Encerramento": "encerramento",
    "Identidade": "identidade",
    "Sustentação": "sustentacao",
    "Amparo": "amparo"
};

async function getVisitorCountry() {
    try {
        const response = await fetch("https://ipapi.co/json/");

        if (!response.ok) {
            throw new Error("Não foi possível identificar o país.");
        }

        const data = await response.json();

        return data.country_code || null;

    } catch (error) {
        console.warn("Falha na localização por IP:", error);

        // Alternativa para falha de localização
        return navigator.language.toLowerCase() === "pt-br"
            ? "BR"
            : null;
    }
}

async function getVisitorCurrency() {
    const params = new URLSearchParams(window.location.search);

    // Permite simular países durante os testes
    const simulatedCountry = params.get("teste-pais");

    const country = simulatedCountry
        ? simulatedCountry.toUpperCase()
        : await getVisitorCountry();

    return country === "BR" ? "real" : "dolar";
}

const productImages = {
    "Clareza": "images/clareza-kit.png",
    "Encerramento": "images/divorcio.png",
    "Identidade": "images/desvinculacao.png",
    "Sustentação": "images/comunidade.png",
    "Amparo": "images/blindagem.png"
};

function createProductBanner(product, copy, currency) {
    const link = productLinks[product]?.[currency];
    const image = productImages[product];
    const previewContent = `
        <img src="${image}" alt="${productNames[product]}" loading="lazy">
        <div class="product-preview-footer">
            <strong>CONHEÇA A EXPERIÊNCIA</strong>
            <span>Clique no banner para conhecer o produto.</span>
        </div>
    `;

    return `
        <section class="product-banner">
            <span class="banner-label">INDICAÇÃO PARA O SEU MOMENTO</span>
            <h2>O QUE PODE TE AJUDAR AGORA</h2>
            <h3>${productNames[product]}</h3>
            <p>${copy}</p>
            ${link
                ? `<a class="product-preview" href="${link}" target="_blank" rel="noopener noreferrer" aria-label="Conhecer ${productNames[product]}">${previewContent}</a>`
                : `<div class="product-preview" aria-label="${productNames[product]}">${previewContent}</div>`
            }
        </section>
    `;
}


async function showResults(result) {

    if (result.status !== "indicado") {
        screen.innerHTML = `<div class="panel results"><h1>RESULTADO INCONCLUSIVO</h1><p>Suas respostas não apontaram um único material para este momento. Nenhum produto será indicado automaticamente.</p><div class="result-alert">Se você está em perigo imediato, procure ajuda local agora.</div><div class="actions"><button class="primary" id="restart" type="button">REFAZER TESTE</button></div></div>`;
        document.querySelector("#restart").addEventListener("click", () => {
            Object.keys(answers).forEach(key => delete answers[key]);
            Object.keys(reflections).forEach(key => delete reflections[key]);
            start();
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
        return;
    }

    const arName = profileNames.find(name => name.endsWith(result.arquetipo.name)) || null;
    const paName = partnerNames.find(name => name.endsWith(result.parceiro.name)) || null;
    const deName = result.dependencia.name === "Sustentacao" ? "Sustentação" : result.dependencia.name;
    const ar = [{ name: arName || "Perfil misto", pct: result.arquetipo.percent / 100 }];
    const pa = [{ name: paName || "Padrões mistos", pct: result.parceiro.percent / 100 }];
    const de = [{ name: deName, pct: result.dependencia.percent / 100 }];

    const formatPct = result =>
        `${Math.round(result.pct * 100)}%`;

    const selectedProduct = de[0].name;
    const selectedProductName = productNames[selectedProduct];
    const selectedProductCopy = productCopy[selectedProduct];

    // Identifica o país antes de montar o banner
    const currency = await getVisitorCurrency();

    screen.innerHTML = `

        <div class="panel results">

            <div class="result-banner">

                <span class="banner-label">
                    SUA LEITURA PERSONALIZADA
                </span>

                <h2>SEU RESULTADO FOI IDENTIFICADO</h2>

                <p>
                    A partir das suas respostas, identificamos
                    características importantes do seu perfil.
                </p>

            </div>

            <div class="result-tag">
                RESULTADO DO TESTE
            </div>

            <h1>O SEU PERFIL</h1>

            <div class="result-card">

                <h2>
                    ${ar[0].name}
                    <span class="result-percent">
                        ${formatPct(ar[0])}
                    </span>
                </h2>

                <p>${profileCopy[ar[0].name] || "Suas respostas apontaram mais de um perfil com a mesma pontuação."}</p>

            </div>

            <details>

                <summary>
                    LER MAIS - ONDE VOCÊ ESTÁ TRAVADA
                </summary>

                <div class="result-card">

                    <h2>
                        ${de[0].name}
                        <span class="result-percent">
                            ${formatPct(de[0])}
                        </span>
                    </h2>

                    <p>${dependencyCopy[de[0].name]}</p>

                </div>

            </details>

            <details>

                <summary>
                    LER MAIS - QUEM ESTAVA DO OUTRO LADO
                </summary>

                <div class="result-card">

                    <h2>
                        ${pa[0].name}
                        <span class="result-percent">
                            ${formatPct(pa[0])}
                        </span>
                    </h2>

                    <p>${partnerCopy[pa[0].name] || "Suas respostas apontaram mais de um padrão do parceiro com a mesma pontuação."}</p>

                </div>

            </details>

            ${createProductBanner(
                selectedProduct,
                selectedProductCopy,
                currency
            )}

            <div class="result-alert">
                Se você está em perigo imediato, procure ajuda local agora.
            </div>

            <div class="actions">

                <button
                    class="secondary"
                    id="exitTest"
                    type="button"
                >
                    ENCERRAR
                </button>

                <button
                    class="primary"
                    id="restart"
                    type="button"
                >
                    REFAZER TESTE
                </button>

            </div>

        </div>
    `;

    document.querySelector("#restart").addEventListener("click", () => {

        Object.keys(answers).forEach(key => delete answers[key]);
        Object.keys(reflections).forEach(key => delete reflections[key]);

        start();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    document.querySelector("#exitTest").addEventListener("click", () => {

        screen.innerHTML = `
            <div class="panel intro">

                <h1>TESTE FINALIZADO</h1>

                <p>Obrigada por participar.</p>

                <p>
                    Você concluiu o teste e já pode encerrar esta página.
                </p>

            </div>
        `;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });
}

function renderIntro() {

    screen.innerHTML = `
        <div class="panel intro">

            <h1>ANTES DE COMEÇAR</h1>

            <p>
                Este teste tem 33 afirmações e 3 perguntas finais.
                Leva cerca de 6 minutos.
            </p>

            <p>Ao continuar, você concorda que:</p>

            <p>
                • Suas respostas são recebidas pela equipe da Claudya Dem.
            </p>

            <p>
                • Você pode receber conteúdos e comunicações sobre o tema,
                e pode pedir o cancelamento quando quiser.
            </p>

            <p>
                • Ao final, além da leitura do seu perfil, você vai receber
                a indicação de um material da Claudya Dem escolhido a
                partir do seu resultado.
            </p>

            <p>
                Este teste é uma leitura de perfil feita a partir das suas
                respostas. Não é diagnóstico, não é avaliação psicológica
                e não substitui acompanhamento profissional.
            </p>

            <p>
                Registramos apenas marcos de progresso para melhorar
                o questionário, sem guardar respostas parciais.
            </p>

            <div class="notice">
                Se você está em perigo imediato, procure ajuda local agora.
            </div>

            <label class="consent">
                <input type="checkbox" id="consent">
                <span>Li e concordo</span>
            </label>

            <!-- FORMULÁRIO DE CONTATO -->

            <div class="contact-form" id="contactForm" hidden>

                <h2>Preencha seus dados para contato</h2>

                <p>
                    Informe seus dados abaixo para continuar com o teste.
                </p>

                <div class="contact-field">
                    <label for="contactName">Nome completo</label>
                    <input
                        type="text"
                        id="contactName"
                        placeholder="Digite seu nome completo"
                        autocomplete="name"
                        required
                    >
                </div>

                <div class="contact-field">
                    <label for="contactEmail">E-mail</label>
                    <input
                        type="email"
                        id="contactEmail"
                        placeholder="Digite seu melhor e-mail"
                        autocomplete="email"
                        required
                    >
                </div>

                    <div class="contact-field">
                        <label for="contactPhone">Telefone / WhatsApp</label>
                        <input
                            type="tel"
                            id="contactPhone"
                            placeholder="Digite seu telefone"
                            autocomplete="tel"
                            required
                        >
                    </div>

            </div>

            <button class="primary" id="start" disabled>
                COMEÇAR O TESTE
            </button>

        </div>
    `;

    const consent = screen.querySelector("#consent");
    const contactForm = screen.querySelector("#contactForm");
    const startButton = screen.querySelector("#start");

    const nameInput = screen.querySelector("#contactName");
    const emailInput = screen.querySelector("#contactEmail");
    const phoneInput = screen.querySelector("#contactPhone");

    const iti = window.intlTelInput(phoneInput, {
        initialCountry: "br",
        separateDialCode: false,
        nationalMode: false,
        autoPlaceholder: "polite",
        loadUtils: () =>
            import("https://cdn.jsdelivr.net/npm/intl-tel-input@25.3.1/build/js/utils.js")
    });

    let phoneUtilsReady = false;
    iti.promise.then(() => {
        phoneUtilsReady = true;
        validateContactForm();
    });

    // Libera o formulário depois do consentimento

    consent.addEventListener("change", () => {

        contactForm.hidden = !consent.checked;

        startButton.disabled = true;

        if (!consent.checked) {
            contactData = {
                name: "",
                email: "",
                phone: ""
            };
        }

    });

 
    // Verifica se todos os dados foram preenchidos corretamente
function validateContactForm() {
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();

    const validName = name.length >= 3 &&
        name.split(/\s+/).filter(Boolean).length >= 2;

    const validEmail = emailInput.validity.valid &&
        email.length > 0;

    let validPhone = false;

    if (phoneUtilsReady) {
        validPhone = iti.isValidNumber();
    }

    startButton.disabled = !(
        consent.checked &&
        validName &&
        validEmail &&
        validPhone
    );
}

// Verifica os campos enquanto a pessoa digita
nameInput.addEventListener("input", validateContactForm);
emailInput.addEventListener("input", validateContactForm);
phoneInput.addEventListener("input", validateContactForm);
phoneInput.addEventListener("countrychange", validateContactForm);
    // Verifica os campos enquanto a pessoa digita

    nameInput.addEventListener("input", validateContactForm);
    emailInput.addEventListener("input", validateContactForm);

    // Inicia o teste somente com os dados válidos

    startButton.addEventListener("click", () => {

        validateContactForm();

        if (startButton.disabled || !consent.checked) return;

            contactData = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            phone: iti.getNumber()
        };

        start();

    });

}

renderIntro();






