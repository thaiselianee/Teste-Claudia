const screen = document.querySelector("#screen");
const scale = ["� exatamente assim", "Acontece bastante", "�s vezes", "N�o � assim"];
const points = [3, 2, 1, 0];

const questions = [
    { axis: "arquetipo", type: "A Salvadora", text: "Eu pesquiso, dou conselhos e fa�o o trabalho mental dobrado quando sinto que h� um problema a ser resolvido na rela��o." },
    { axis: "arquetipo", type: "A Salvadora", text: "Quando n�o tem nada para resolver com ele, eu me sinto vazia e sem objetivo, e come�o a remexer no passado para tentar resolver alguma lacuna." },
    { axis: "arquetipo", type: "A Silenciosa", text: "Eu escondo o meu desconforto duvidando do meu pr�prio sentimento, preferindo que eu esteja errada em vez do meu parceiro, para n�o precisar verbalizar." },
    { axis: "arquetipo", type: "A Silenciosa", text: "Eu guardo o que me incomoda e depois fico fragilizada sem saber explicar por qu�." },
    { axis: "arquetipo", type: "A Perdoadora", text: "Eu j� perdoei coisas que tinha prometido a mim mesma que n�o ia perdoar, porque dessa vez ele pediu desculpas e eu quis acreditar que ele ia mudar." },
    { axis: "arquetipo", type: "A Perdoadora", text: "Quando eu me magoo, ou me exalto, eu me cobro por n�o ter tido mais paci�ncia e me sinto culpada." },
    { axis: "arquetipo", type: "A Vigilante", text: "Eu confiro o celular, o hor�rio ou as redes sociais dele." },
    { axis: "arquetipo", type: "A Vigilante", text: "Quando est� tudo bem, eu sinto que a qualquer momento algo ruim vai acontecer, e depois que esse algo acontece eu me sinto estranhamente aliviada." },
    { axis: "arquetipo", type: "A Idealizadora", text: "Eu volto nas fotos e nas mensagens do come�o." },
    { axis: "arquetipo", type: "A Idealizadora", text: "Eu sinto mais falta de como o meu parceiro era no in�cio do que de como a rela��o � hoje." },
    { axis: "parceiro", type: "O Chantagista", text: "Ele amea�a ir embora quando n�o consegue o que quer, e tem o h�bito de me recompensar quando eu fa�o o que ele deseja." },
    { axis: "parceiro", type: "O Chantagista", text: "Eu me sinto em d�vida com ele o tempo todo." },
    { axis: "parceiro", type: "O Explosivo", text: "O meu parceiro grita, bate a porta ou joga alguma coisa quando se irrita." },
    { axis: "parceiro", type: "O Explosivo", text: "Eu prefiro medir tudo o que eu falo a dar a ele a chance de se exaltar." },
    { axis: "parceiro", type: "O Vitimista", text: "Em qualquer briga, no fim quem est� sofrendo � ele." },
    { axis: "parceiro", type: "O Vitimista", text: "Eu me sinto cruel quando coloco um limite com ele." },
    { axis: "parceiro", type: "O Misto", text: "Num dia ele � carinhoso e no outro � frio, sem nada ter acontecido." },
    { axis: "parceiro", type: "O Misto", text: "Coisas que nunca incomodaram o meu parceiro, num dia aleat�rio, come�am a ser um problema." },
    { axis: "dependencia", type: "Clareza", text: "Eu j� pesquisei sobre relacionamento narcisista para tentar entender se � isso que eu estou vivendo." },
    { axis: "dependencia", type: "Clareza", text: "Eu fico entre achar que ele � terr�vel e achar que o problema sou eu, e mudo de opini�o no mesmo dia." },
    { axis: "dependencia", type: "Clareza", text: "Eu j� pensei: ser� que eu estou exagerando?" },
    { axis: "dependencia", type: "Encerramento", text: "Eu refa�o discuss�es antigas na minha cabe�a." },
    { axis: "dependencia", type: "Encerramento", text: "Eu sinto um �dio mortal e uma paix�o acalorada pelo meu parceiro no mesmo dia." },
    { axis: "dependencia", type: "Encerramento", text: "Eu n�o consigo ficar em paz porque preciso que ele reconhe�a o que fez." },
    { axis: "dependencia", type: "Identidade", text: "Eu ainda n�o voltei a fazer as coisas que eu fazia antes dele." },
    { axis: "dependencia", type: "Identidade", text: "Tempo livre me d� um inc�modo, principalmente no fim de semana." },
    { axis: "dependencia", type: "Identidade", text: "Se me perguntam do que eu gosto, eu n�o tenho tanta certeza mais." },
    { axis: "dependencia", type: "Sustenta��o", text: "Eu melhoro por umas semanas e depois volto para o mesmo lugar." },
    { axis: "dependencia", type: "Sustenta��o", text: "Depois de um tempo sozinha com isso, eu vou afrouxando o que eu tinha decidido." },
    { axis: "dependencia", type: "Sustenta��o", text: "Eu j� coloquei um limite com ele e deixei esse limite cair depois." },
    { axis: "dependencia", type: "Amparo", text: "Eu come�o a fazer coisas para resolver a rela��o, mas sempre volto atr�s." },
    { axis: "dependencia", type: "Amparo", text: "Quando encaro a possibilidade de ir embora, eu me sinto mais indecisa." },
    { axis: "dependencia", type: "Amparo", text: "Quando converso com algu�m sobre terminar e essa pessoa me incentiva, eu me sinto mais inspirada que o normal." }
];

const reflection = [
    "Se voc� pudesse, gostaria de voltar no tempo e nunca ter conhecido o seu parceiro?",
    "Se amanh� voc� acordasse e ele fosse embora, voc� se sentiria mais aliviada ou mais desesperada?",
    "Voc� gostaria de ajuda para resolver o que ainda te prende a ele?"
];

const profileNames = ["A Salvadora", "A Silenciosa", "A Perdoadora", "A Vigilante", "A Idealizadora"];
const partnerNames = ["O Chantagista", "O Explosivo", "O Vitimista", "O Misto"];
const depNames = ["Clareza", "Encerramento", "Identidade", "Sustenta��o", "Amparo"];

const answers = {};
const reflections = {};
let quizQuestions = [];
const quizEndpoint = "https://criadordigital-n8n-editor.bbw7sv.easypanel.host/webhook/quiz-claudia-dem-tipificacao-v1";
const progressEndpoint = "https://criadordigital-n8n-editor.bbw7sv.easypanel.host/webhook/quiz-claudia-dem-progresso-v1";
let submissionId = null;
let startedAt = null;
let trackingConsent = false;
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
        scored[`q${String(number).padStart(2, "0")}`] = points[answers[index]];
    });
    return {
        submission_id: submissionId,
        consent: trackingConsent,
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
    if (!response.ok) throw new Error("N�o foi poss�vel registrar suas respostas.");
    const result = await response.json();
    if (!result.ok) throw new Error("N�o foi poss�vel calcular o resultado.");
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
                    <span>QUESTION�RIO COMPLETO</span>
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
                    Responda �s 36 perguntas para concluir o teste.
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
            notice.textContent = "N�o foi poss�vel concluir agora. Tente novamente em instantes.";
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

    // Libera a finaliza��o
    if (finishButton) {
        finishButton.disabled = !isQuestionnaireComplete();
    }

    // Atualiza a mensagem
    if (notice) {

        if (isQuestionnaireComplete()) {

            notice.textContent =
                "Tudo preenchido! Voc� j� pode finalizar o teste.";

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
            notice.textContent = "Tudo preenchido! Voc� j� pode finalizar o teste.";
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
    "A Salvadora": `Voc� � aquela que a amiga liga �s onze da noite.

N�o � s� com ele. � com a sua m�e, com a sua irm�, no trabalho. Alguma coisa quebra e procuram voc�. Voc� escuta, pesquisa, liga para algu�m que conhece algu�m, organiza. E resolve. Faz isso h� tanto tempo que j� virou parte do seu nome.

Tem gente que acha isso ingenuidade. � capacidade. Voc� olha para uma pessoa e v� o que ela daria conta de ser, e muita gente virou coisa melhor porque voc� apostou primeiro. Voc� n�o larga ningu�m no meio do caminho.

S� que esse cuidado todo � de m�o �nica. Voc� sabe o que o seu parceiro precisa antes dele saber, e n�o sabe o que voc� precisa. J� faz um tempo que n�o sabe. Quando algu�m depende de voc�, voc� se sente no lugar certo, e � por isso que voc� acaba escolhendo quem est� mal em vez de quem est� bem. Com quem est� bem voc� n�o sabe muito bem o que fazer.

O que mais pesa � a conta que voc� faz no fim. Se ele n�o melhorou, foi voc� que n�o deu conta. Voc� se esgota, n�o sobra nada para voc�, e ainda fica com a sensa��o de que tinha como ter feito mais.`,

    "A Silenciosa": `As pessoas te acham tranquila.

Voc� entra numa sala e j� sabe quem brigou. Percebe o clima antes de qualquer um, e porque percebe, voc� se ajusta: muda de assunto na hora certa, baixa a bola, segura a sua parte. Nunca � voc� que causa problema. Em casa, no trabalho, com a fam�lia, voc� � sempre a parte f�cil.

Isso te deu paci�ncia e uma leitura de gente que pouca gente tem. Voc� n�o precisa que falem para entender.

Mas em algum momento voc� fez uma conta e viu que dizer o que te incomoda sai mais caro do que engolir. Ent�o engoliu. E o seu jeito de engolir � espec�fico: voc� n�o finge que est� tudo bem, voc� se convence de que est�. Duvida do que voc� sentiu. Acha que entendeu errado, que foi sens�vel demais, que n�o era para tanto. Porque se n�o foi voc� que entendeu errado, vai ter que falar com ele.

Isso n�o vai embora. Fica guardado e vai saindo em cansa�o sem explica��o. Um gosto que voc� deixou de ter. Uma amiga que voc� parou de ver. Uma vontade que voc� n�o comentou com ningu�m. E um dia algu�m pergunta do que voc� gosta e voc� fica uns segundos sem resposta.`,

    "A Perdoadora": `Voc� � leal de um jeito que quase n�o existe mais.

Quando voc� gosta de algu�m, voc� fica. Fase ruim, erro, briga feia, voc� aguenta e d� outra chance. Para voc� ningu�m deve ser resumido ao pior dia, e voc� vive assim, n�o � s� discurso.

A parte dif�cil � que voc� perdoa antes de acontecer qualquer mudan�a. Ele pede desculpa e para voc� j� valeu, porque voc� quer que seja verdade. A� o mesmo limite � quebrado de novo, e voc� perdoa de novo. Voc� j� perdoou coisa que tinha jurado para si mesma que n�o ia perdoar.

E a r�gua � diferente. Quando o seu parceiro erra, voc� entende o contexto dele. Quando voc� erra, ou se exalta, ou perde a paci�ncia, voc� se cobra. Sai da briga achando que devia ter sido mais calma, inclusive nas vezes em que n�o foi voc� que come�ou.

Voc� defende ele na frente da sua fam�lia e guarda a m�goa para voc�. A conta cresce sem ningu�m ver. E quando pensa em se afastar, vem culpa, como se sair fosse uma maldade sua.`,

    "A Vigilante": `Voc� repara em tudo.

O tom de voz que mudou. A resposta que demorou dez minutos a mais. A frase dele que n�o fechou direito. Voc� junta essas coisas e chega na conclus�o antes de todo mundo, e quase nunca erra. � por isso que voc� confia nisso. Te enganar � dif�cil.

O pre�o � que n�o tem hora de desligar. Dia bom � o que te cansa mais. Quando est� calmo, voc� fica esperando. E quando acontece alguma coisa ruim vem at� um al�vio, porque pelo menos agora voc� sabe. Esse al�vio � a parte que devia te preocupar, porque quer dizer que nem na calma voc� descansa.

�s vezes a ansiedade se veste de intui��o e nem voc� consegue separar as duas. Briga por medo e n�o por fato. Confere, se arrepende de ter conferido, promete que n�o confere mais, e confere. Voc� n�o � desconfiada por natureza. Em algum momento voc� levou um susto grande, e desde ent�o abaixar a guarda passou a ser a mesma coisa que ficar exposta.`,

    "A Idealizadora": `Voc� vai com tudo.

Quando acredita numa coisa, voc� entra inteira. Tem imagina��o, enxerga beleza em detalhe que ningu�m nota, e v� o futuro com uma nitidez que faz ele parecer logo ali. Quem convive com voc� sente isso e gosta de estar perto.

O problema � que a sua imagina��o ganha da realidade. Voc� se apaixona pelo homem que voc� consegue ver ali dentro, e continua investindo nele depois que a vida j� mostrou outra coisa. Os sinais chegam claros e voc� arruma uma explica��o para cada um, porque enxergar significa perder o que voc� imaginou.

A� voc� fica morando no come�o. Volta nas fotos, rel� mensagem de tr�s anos atr�s, lembra de como o seu parceiro era. Sente mais falta daqueles primeiros meses do que de todo o tempo que veio depois. E enquanto voc� espera ele voltar a ser aquele, um ciclo que j� terminou continua aberto.`
};

const dependencyCopy = {
    "Clareza": `Voc� j� pesquisou. Mais de uma vez, de madrugada.

Digitou no Google alguma varia��o de "ser� que meu relacionamento � abusivo". Leu, se reconheceu em parte, e fechou o celular sem conclus�o nenhuma. Porque sempre tem uma parte que n�o encaixa, e aquela parte � suficiente para voc� pensar que talvez n�o seja isso.

Num dia voc� tem certeza de que ele passou do limite. No dia seguinte voc� lembra das coisas boas e pensa que foi voc� que dramatizou. As duas vers�es convivem na sua cabe�a, e nenhuma ganha.

O que te deixa parada n�o � falta de informa��o. � que informa��o solta n�o serve. Voc� j� leu de tudo e continua sem saber dizer, em uma frase, o que exatamente est� errado. E ningu�m consegue decidir sobre uma coisa que n�o consegue nomear.

Ler sobre o assunto � uma coisa. Se ver mapeada � outra.`,

    "Encerramento": `Por fora, est� resolvido.

Voc� trabalha, dorme, ri, faz plano para o ano que vem. E tem uma discuss�o de anos atr�s que voc� refaz na cabe�a, sempre com uma resposta melhor do que a que voc� deu na hora.

Voc� sente um �dio mortal e uma paix�o acalorada pelo mesmo homem, �s vezes no mesmo dia, e isso te d� vergonha. Voc� acha que j� devia ter superado.

O que mant�m isso aberto � uma condi��o que voc� nem sabe que colocou: voc� precisa que ele reconhe�a o que fez. Enquanto for o reconhecimento dele que fecha a hist�ria, ela n�o fecha, porque ele n�o vai dar.

A chave do fim ficou com ele. E enquanto estiver com ele, n�o � voc� que marca a data.`,

    "Identidade": `Te perguntam do que voc� gosta e voc� trava.

Ningu�m avisa dessa parte. Voc� sai da rela��o achando que o vazio vai junto com ele, e o vazio fica. N�o � saudade dele. � que voc� passou anos decidindo em fun��o do humor do seu parceiro e perdeu o costume de querer alguma coisa por conta.

Fim de semana livre te incomoda. As coisas que voc� fazia antes dele voc� ainda n�o retomou, e quando pensa em retomar parece roupa de outra pessoa.

Voc� est� livre e sem refer�ncia ao mesmo tempo. Isso costuma ser confundido com falta de prop�sito. � mais simples que isso: falta crit�rio, e crit�rio d� para reconstruir.`,

    "Sustenta��o": `Voc� j� conseguiu antes. � isso que mais incomoda.

Teve um m�s em que voc� estava firme. Colocou limite com ele, se segurou, dormiu em paz. Voc� sabe que d�, porque voc� j� fez. E depois foi afrouxando, sem data, sem decis�o, sem um acontecimento que explique. Um dia voc� olhou em volta e estava no mesmo lugar de antes.

O que acontece � que o que voc� decidiu n�o se mant�m no sil�ncio. Enquanto voc� est� falando sobre isso com algu�m, voc� segura. Quando passa um tempo sem falar, vai cedendo um pouco por semana, e cada cent�metro parece pequeno na hora.

Voc� n�o precisa aprender de novo o que j� aprendeu. Precisa de um lugar onde o assunto n�o acabe, com mulheres vivendo o mesmo, para voc� n�o ser a �nica sustentando sozinha.`,

    "Amparo": `Voc� j� decidiu. Umas quantas vezes.

Juntou for�a, falou com algu�m, planejou, e depois voltou atr�s. N�o foi falta de clareza. Voc� sabe exatamente o que est� acontecendo com voc�, provavelmente melhor que todo mundo em volta.

O que acontece � que a decis�o n�o para em p� sozinha. Ela depende de quem est� perto naquele dia. Voc� conversa com uma amiga que te incentiva e sente uma for�a que n�o tinha de manh�. A conversa acaba e a for�a vai com ela. No dia seguinte voc� j� est� achando que foi exagero seu.

E quando voc� encara de verdade a possibilidade de sair, n�o fica mais claro. Fica mais emba�ado. Ficam duas certezas contr�rias na sua cabe�a e nenhuma das duas chega at� a noite.

Ler mais sobre o assunto n�o resolve, porque voc� j� leu. O que falta � algu�m do lado durante o caminho todo, e n�o s� no domingo em que voc� teve coragem de falar.`
};

const partnerCopy = {
    "O Chantagista": `COMO ELE �

Ele consegue o que quer pela culpa. N�o grita, nem precisa. A press�o dele � baixa e n�o para, e funciona porque voc� cede antes de virar briga.

COMO ELE PARECIA NO COME�O

Nenhum homem nunca tinha se interessado tanto por voc�. Ele queria saber de tudo, lembrava do que voc� tinha falado, fazia coisa que nem namorado de novela faz. Dava presente, dava tempo, dava aten��o. Sua m�e gostou dele. Suas amigas falaram que voc� deu sorte. E naquele momento n�o tinha nada de errado nisso, era bom e era verdade.

A SOMBRA

Com o tempo, tudo que ele deu virou d�vida. Ele cobra gratid�o pelo que fez, traz os seus erros de tr�s anos atr�s para a discuss�o de hoje, amea�a ir embora quando n�o consegue o que quer. E quando voc� cede, ele volta a ser bom: atencioso, leve, do jeito que era no in�cio. � esse vai e vem que prende. Separados, a cobran�a e o pr�mio n�o segurariam ningu�m.

Voc� passa a calcular se vale a pena dizer n�o, e depois de um tempo para de dizer. Chega num ponto em que voc� j� n�o sabe se o seu limite � leg�timo ou se voc� est� sendo chata.`,

    "O Explosivo": `COMO ELE �

Ele usa a raiva para mandar. Grita, bate porta, joga coisa, intimida com o corpo e com o olhar. Depois vem a calma, o arrependimento e a promessa. E depois repete.

COMO ELE PARECIA NO COME�O

Ele sentia tudo forte, e isso parecia paix�o. Falava o que pensava na hora, n�o ficava com joguinho, e depois de homem morno isso � um al�vio. Era decidido. Brigava por voc� se precisasse. Voc� se sentiu protegida justamente pela for�a que depois virou o problema.

A SOMBRA

A for�a virou contra voc�. E na vers�o dele a culpa � sua, porque foi voc� que provocou.

O que isso faz em voc� � no corpo. Voc� mede a frase antes de falar, porque medir sai mais barato que arriscar. E o alerta n�o desliga nem nos dias bons, porque o seu corpo j� aprendeu que dia bom n�o promete nada.`,

    "O Vitimista": `COMO ELE �

Ele � sempre o injusti�ado. A briga come�a por um motivo e termina com voc� pedindo desculpa.

COMO ELE PARECIA NO COME�O

Ele se abriu r�pido. Contou da inf�ncia, do que deu errado na vida dele, de coisa que disse que nunca tinha contado para ningu�m. Voc� se sentiu a primeira pessoa em quem ele confiou de verdade. Isso cria v�nculo muito r�pido, e num mundo de homens que n�o falam nada, ele parecia o sens�vel. Voc� quis cuidar. Qualquer mulher decente teria querido.

A SOMBRA

A dor dele nunca saiu do centro. Cr�tica virou prova de que ele � maltratado. Limite seu virou crueldade. Ele se fecha, ou chora, e a� o assunto deixa de ser o que voc� falou e passa a ser como ele ficou. A sua parte da hist�ria n�o teve lugar.

Voc� passou a cuidar do que o seu parceiro sentia em vez do que voc� sentia. Parou de reclamar porque reclamar j� parecia ataque. E se sente cruel quando p��e um limite, que � exatamente o que essa t�tica produz.`,

    "O Misto": `COMO ELE �

Ele alterna. Encantador num dia, frio no outro, v�tima no seguinte, conforme o que funciona. N�o tem como prever.

COMO ELE PARECIA NO COME�O

Foi o melhor come�o de todos. Divertido, atento, surpreendente. Voc� contava para as amigas e elas queriam um igual. E tem a parte mais dif�cil: ele n�o parou de ter esses dias. A vers�o boa dele ainda aparece, e ela � verdadeira. � por isso que esse tipo � o mais dif�cil de largar. Voc� n�o inventou o homem bom. Voc� conviveu com ele.

A SOMBRA

Nada avisa qual vers�o vem. Coisa que nunca o incomodou, num dia qualquer, vira problema. Ele nega o que disse, diminui o que fez, e voc� sai da conversa sem saber mais o que foi real.

Esse vai e vem mant�m voc� atenta, procurando o jeito certo de agir para trazer de volta a vers�o boa. O que isso cobra de voc� � a sua percep��o. Voc� come�a a desconfiar do que voc� mesma viu.`
};

const productCopy = {
    "Clareza": `Pelas suas respostas, o ponto onde voc� est� travada agora � Clareza. Existe um material da Cl�udia feito exatamente para esse ponto.

S�o 9 testes que mostram, um por um, o que pode estar te prendendo nessa rela��o e por que sair � t�o dif�cil. N�o � diagn�stico e n�o � mais um texto para ler. � voc� vendo o seu pr�prio padr�o organizado na sua frente, que � o que falta para voc� conseguir nomear o que est� acontecendo.`,

    "Encerramento": `Pelas suas respostas, o ponto onde voc� est� travada agora � Encerramento. Existe um material da Cl�udia feito exatamente para esse ponto.

� uma experi�ncia conduzida pela Cl�udia, gravada, pr�pria para encerrar o v�nculo com ele no plano simb�lico. Tem data, tem condu��o e n�o depende de nada que o seu parceiro fa�a. V�m dois �udios junto: um para ouvir depois do ritual e um para fortalecer o que vem a seguir.`,

    "Identidade": `Pelas suas respostas, o ponto onde voc� est� travada agora � Identidade. Existe um material da Cl�udia feito exatamente para esse ponto.

� um curso de resgate de identidade, com exerc�cio pr�tico. Voc� reconstr�i quem voc� era antes dessa rela��o e volta a confiar na sua voz e nas suas escolhas. Pede participa��o sua, n�o � s� assistir. E ao concluir, voc� recebe o b�nus Mulher Restaurada, que � o passo seguinte.`,

    "Sustenta��o": `Pelas suas respostas, o ponto onde voc� est� travada agora � Sustenta��o. Existe um material da Cl�udia feito exatamente para esse ponto.

� um lugar que n�o acaba. Todo m�s um tema novo, com teste in�dito, �udio guiado, debate e um aul�o ao vivo de at� duas horas. O primeiro tema � Limites. Voc� entra quando quiser, tem acesso � biblioteca inteira, e cancela quando quiser. Serve justamente para voc� n�o ser a �nica sustentando sozinha o que voc� j� decidiu.`,

    "Amparo": `Pelas suas respostas, o ponto onde voc� est� travada agora � Amparo. Existe um material da Cl�udia feito exatamente para esse ponto.

Voc� n�o precisa de mais informa��o, voc� j� tem. Precisa de algu�m conduzindo, semana a semana, com data de come�o e de fim, e de outras mulheres passando pelo mesmo do seu lado. A mentoria � isso: oito encontros ao vivo com a Cl�udia, exerc�cio entre um encontro e outro, e um grupo de mulheres no mesmo ponto que voc�.`
};

const productNames = {
    "Clareza": "KIT 9 TESTES",
    "Encerramento": "DIV�RCIO ENERG�TICO",
    "Identidade": "DESVINCULA��O NARCISISTA",
    "Sustenta��o": "COMUNIDADE",
    "Amparo": "MENTORIA BLINDAGEM EMOCIONAL"
};



const productLinks = {
    "Clareza": {
        real: null,
        dolar: null
    },

    "Encerramento": {
        real: "https://thaiselianee.github.io/Pagina-de-Vendas-Divorcio-Energetico-/",
        dolar: "https://thaiselianee.github.io/Pagina-de-Vendas-Divorcio-Energetico-Dolar/"
    },

    "Identidade": {
        real: "https://thaiselianee.github.io/Pagina-de-Vendas---Desvinculacao-Narcisista/",
        dolar: "https://thaiselianee.github.io/Pagina-de-Vendas---Desvinculacao-Narcisista---DOLAR/"
    },

    "Sustenta��o": {
        real: null,
        dolar: null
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
    "Sustenta��o": "sustentacao",
    "Amparo": "amparo"
};

async function getVisitorCountry() {
    try {
        const response = await fetch("https://ipapi.co/json/");

        if (!response.ok) {
            throw new Error("N�o foi poss�vel identificar o pa�s.");
        }

        const data = await response.json();

        return data.country_code || null;

    } catch (error) {
        console.warn("Falha na localiza��o por IP:", error);

        // Alternativa para falha de localiza��o
        return navigator.language.toLowerCase() === "pt-br"
            ? "BR"
            : null;
    }
}

async function getVisitorCurrency() {
    const params = new URLSearchParams(window.location.search);

    // Permite simular pa�ses durante os testes
    const simulatedCountry = params.get("teste-pais");

    const country = simulatedCountry
        ? simulatedCountry.toUpperCase()
        : await getVisitorCountry();

    return country === "BR" ? "real" : "dolar";
}

const productImages = {
    "Clareza": "images/clareza.jpg",
    "Encerramento": "images/divorcio.jpg",
    "Identidade": "images/desvinculacao.jpg",
    "Sustenta��o": "images/comunidade.jpg",
    "Amparo": "images/blindagem.jpg"
};

function createProductBanner(product, copy, currency) {
    const link = productLinks[product]?.[currency];
    const image = productImages[product];
    const previewContent = `
        <img src="${image}" alt="${productNames[product]}" loading="lazy">
        <div class="product-preview-footer">
            <strong>CONHE�A A EXPERI�NCIA</strong>
            <span>Clique no banner para conhecer o produto.</span>
        </div>
    `;

    return `
        <section class="product-banner">
            <span class="banner-label">INDICA��O PARA O SEU MOMENTO</span>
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
        screen.innerHTML = `<div class="panel results"><h1>RESULTADO INCONCLUSIVO</h1><p>Suas respostas n�o apontaram um �nico material para este momento. Nenhum produto ser� indicado automaticamente.</p><div class="result-alert">Se voc� est� em perigo imediato, procure ajuda local agora.</div><div class="actions"><button class="primary" id="restart" type="button">REFAZER TESTE</button></div></div>`;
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
    const deName = result.dependencia.name === "Sustentacao" ? "Sustenta��o" : result.dependencia.name;
    const ar = [{ name: arName || "Perfil misto", pct: result.arquetipo.percent / 100 }];
    const pa = [{ name: paName || "Padr�es mistos", pct: result.parceiro.percent / 100 }];
    const de = [{ name: deName, pct: result.dependencia.percent / 100 }];

    const formatPct = result =>
        `${Math.round(result.pct * 100)}%`;

    const selectedProduct = de[0].name;
    const selectedProductName = productNames[selectedProduct];
    const selectedProductCopy = productCopy[selectedProduct];

    // Identifica o pa�s antes de montar o banner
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
                    caracter�sticas importantes do seu perfil.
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

                <p>${profileCopy[ar[0].name] || "Suas respostas apontaram mais de um perfil com a mesma pontua��o."}</p>

            </div>

            <details>

                <summary>
                    LER MAIS - ONDE VOC� EST� TRAVADA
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

                    <p>${partnerCopy[pa[0].name] || "Suas respostas apontaram mais de um padr�o do parceiro com a mesma pontua��o."}</p>

                </div>

            </details>

            ${createProductBanner(
                selectedProduct,
                selectedProductCopy,
                currency
            )}

            <div class="result-alert">
                Se voc� est� em perigo imediato, procure ajuda local agora.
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
                    Voc� concluiu o teste e j� pode encerrar esta p�gina.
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

            <h1>ANTES DE COME�AR</h1>

            <p>
                Este teste tem 33 afirma��es e 3 perguntas finais.
                Leva cerca de 6 minutos.
            </p>

     
                <p>Ao continuar, voc� concorda que:</p>

                <p>
                     Suas respostas s�o recebidas pela equipe da Cl�udya Dem.
                </p>

                <p>
                     Voc� pode receber conte�dos e comunica��es sobre o tema, e pode pedir o cancelamento quando quiser.
                </p>

                <p>
                     Ao final, al�m da leitura do seu perfil, voc� vai receber a indica��o de um material da Cl�udya Dem escolhido a partir do seu resultado.
                </p>

                <p>
                    Este teste � uma leitura de perfil feita a partir das suas
                    respostas. N�o � diagn�stico, n�o � avalia��o psicol�gica
                    e n�o substitui acompanhamento profissional.
                </p>
                <p>Registramos apenas marcos de progresso para melhorar o question�rio, sem guardar respostas parciais.</p>

                <div class="notice">
                    Se voc� est� em perigo imediato, procure ajuda local agora.
                </div>


            <label class="consent">
                <input type="checkbox" id="consent">
                <span>Li e concordo</span>
            </label>

            <button class="primary" id="start" disabled>
                COME�AR O TESTE
            </button>

        </div>
    `;

    document.querySelector("#consent").addEventListener("change", e => {
        document.querySelector("#start").disabled = !e.target.checked;
    });

    document.querySelector("#start").addEventListener("click", start);
}

renderIntro();





