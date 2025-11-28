// ======== Banque de questions (extraites de la présentation) ========
const theoryQuestions = [
    {
        q: "Que permet le langage procédural MySQL au-delà des requêtes SQL classiques ?",
        o: [
            "Uniquement styliser des résultats",
            "Automatiser et sécuriser des traitements via blocs BEGIN…END",
            "Remplacer le SGBD",
            "Créer des vues matérialisées",
        ],
        c: 1,
    },
    {
        q: "Quelle différence clé entre procédure stockée et fonction en MySQL ?",
        o: [
            "Aucune différence",
            "La fonction retourne une valeur, la procédure non",
            "La procédure se déclenche automatiquement",
            "La fonction ne peut pas utiliser BEGIN…END",
        ],
        c: 1,
    },
    {
        q: "IN/OUT/INOUT signifient :",
        o: [
            "IN=sortie, OUT=entrée, INOUT=rien",
            "IN=entrée, OUT=sortie, INOUT=entrée/sortie",
            "Tous équivalents",
            "Uniquement pour les triggers",
        ],
        c: 1,
    },
    {
        q: "Les variables de session @var en MySQL…",
        o: [
            "Sont globales à tous les utilisateurs",
            "Persistent après déconnexion",
            "Sont valables pour la session courante seulement",
            "Sont interdites dans un SELECT",
        ],
        c: 2,
    },
    {
        q: "LOCK TABLES … READ/WRITE sert à :",
        o: [
            "Créer des index automatiquement",
            "Contrôler l’accès concurrent (lecture/écriture)",
            "Accélérer l’UI",
            "Forcer l’usage d’InnoDB",
        ],
        c: 1,
    },
    {
        q: "Quelle structure n’existe PAS en MySQL procédural ?",
        o: ["IF … THEN", "CASE", "SWITCH", "IF … ELSEIF … ELSE"],
        c: 2,
    },
    {
        q: "Quelle boucle s’exécute au moins une fois ?",
        o: ["LOOP", "WHILE", "REPEAT … UNTIL", "Aucune"],
        c: 2,
    },
    {
        q: "Quelle paire contrôle l’enregistrement/annulation d’une transaction ?",
        o: ["SAVE/RESTORE", "COMMIT/ROLLBACK", "OPEN/CLOSE", "START/STOP"],
        c: 1,
    },
    {
        q: "DECLARE … HANDLER sert à :",
        o: [
            "Créer un index FULLTEXT",
            "Gérer proprement des erreurs (CONTINUE/EXIT)",
            "Compresser une table",
            "Planifier des événements",
        ],
        c: 1,
    },
    {
        q: "SIGNAL vs RESIGNAL :",
        o: [
            "Aucune différence",
            "SIGNAL lève une erreur ; RESIGNAL la relance dans un handler",
            "SIGNAL crée un trigger ; RESIGNAL le supprime",
            "RESIGNAL compile une procédure",
        ],
        c: 1,
    },
    {
        q: "Un curseur MySQL est…",
        o: [
            "Un plan d’exécution",
            "Une zone mémoire pour parcourir un SELECT ligne par ligne",
            "Une mémoire persistante disque",
            "Un index B-Tree",
        ],
        c: 1,
    },
    {
        q: "Restriction d’un curseur FOR UPDATE :",
        o: [
            "INTERDIT DISTINCT/GROUP BY/UNION/agrégats",
            "INTERDIT WHERE",
            "INTERDIT ORDER BY",
            "INTERDIT LIMIT",
        ],
        c: 0,
    },
    {
        q: "Un TRIGGER est :",
        o: [
            "Une vue matérialisée",
            "Une procédure exécutée automatiquement sur INSERT/UPDATE/DELETE",
            "Un événement planifié",
            "Un type d’index",
        ],
        c: 1,
    },
    {
        q: "Disponibilité OLD/NEW :",
        o: [
            "INSERT → OLD seulement",
            "UPDATE → OLD & NEW ; INSERT → NEW ; DELETE → OLD",
            "DELETE → NEW",
            "Toujours OLD & NEW",
        ],
        c: 1,
    },
    {
        q: "Exemple pratique conforme :",
        o: [
            "AFTER INSERT : recalculer une moyenne dans une table agrégée",
            "AFTER SELECT : archiver",
            "BEFORE UPDATE : ignorer l’âge < 18",
            "AFTER DELETE : empêcher la suppression",
        ],
        c: 0,
    },
];

const practiceQuestions = [
    {
        q: "Conseil d’optimisation correct pour les requêtes :",
        o: [
            "Toujours SELECT *",
            "Préférer WHERE EXISTS à WHERE IN selon les cas",
            "Mettre % au début de LIKE pour accélérer",
            "Toujours OUTER JOIN",
        ],
        c: 1,
    },
    {
        q: "EXPLAIN sert à :",
        o: [
            "Générer des données de test",
            "Analyser le plan d’exécution des requêtes",
            "Créer des triggers",
            "Compresser des tables",
        ],
        c: 1,
    },
    {
        q: "Quel type d’index est dédié à la recherche plein texte ?",
        o: ["B-Tree", "HASH", "FULLTEXT", "SPATIAL"],
        c: 2,
    },
    {
        q: "Moteur recommandé pour transactions et perfs modernes :",
        o: ["MyISAM", "InnoDB", "MEMORY uniquement", "CSV"],
        c: 1,
    },
    {
        q: "Les instructions préparées (PREPARE/EXECUTE) apportent :",
        o: [
            "Plus de latence réseau",
            "Pré-compilation côté serveur et meilleure sécurité (anti-injection)",
            "Suppression des index",
            "Désactivation des transactions",
        ],
        c: 1,
    },
    {
        q: "Stratégie d’indexation :",
        o: [
            "Indexer toutes les colonnes",
            "Indexer surtout les colonnes de WHERE/JOIN/ORDER BY/GROUP BY",
            "Éviter les index uniques",
            "Ne jamais définir de clé primaire",
        ],
        c: 1,
    },
    {
        q: "Bon candidat d’index d’unicité dans un schéma utilisateurs :",
        o: ["Bio (texte long)", "Avatar (BLOB)", "email", "Couleur du thème"],
        c: 2,
    },
    {
        q: "LIKE '%abc' sur colonne non indexée implique :",
        o: [
            "Index utilisé efficacement",
            "Scan séquentiel probable ; éviter % en tête et indexer",
            "Erreur d’exécution",
            "Toujours plus rapide que '='",
        ],
        c: 1,
    },
    {
        q: "Mesure simple côté infra pour IO limitants :",
        o: [
            "Passer au SSD",
            "Changer de thème",
            "Ajouter DISTINCT partout",
            "Désactiver le cache de requêtes",
        ],
        c: 0,
    },
    {
        q: "Bon réflexe contre le problème N+1 (SELECT dans une boucle) :",
        o: [
            "Conserver le pattern",
            "Regrouper en une requête/join pour faire travailler le serveur",
            "Ajouter ORDER BY partout",
            "Créer un trigger",
        ],
        c: 1,
    },
];

// ======== État & logique ========
const MODE_LABEL = {
    theory: "Théorie",
    practice: "Pratique",
};
const QUESTIONS = { theory: theoryQuestions, practice: practiceQuestions };

const modeSelect = document.getElementById("mode-select");
const quizEl = document.getElementById("quiz");
const resultEl = document.getElementById("result");
const modeLabel = document.getElementById("mode-label");
const timerEl = document.getElementById("timer");
const questionContainer = document.getElementById("question-container");
const currentQuestionEl = document.getElementById("current-question");
const totalQuestionsEl = document.getElementById("total-questions");
const nextBtn = document.getElementById("next-btn");
const scoreEl = document.getElementById("score");
const maxScoreEl = document.getElementById("max-score");
const resultMsg = document.getElementById("result-message");

let mode = null;
let idx = 0;
let score = 0;
let selected = null;
let timer = null;
let timeLeft = 25;

function startMode(m) {
    mode = m;
    idx = 0;
    score = 0;
    selected = null;
    modeLabel.textContent = "Mode : " + MODE_LABEL[mode];
    totalQuestionsEl.textContent = QUESTIONS[mode].length;
    maxScoreEl.textContent = QUESTIONS[mode].length;
    modeSelect.classList.add("hidden");
    resultEl.classList.add("hidden");
    quizEl.classList.remove("hidden");
    renderQuestion();
    startTimer();
}

function renderQuestion() {
    const { q, o } = QUESTIONS[mode][idx];
    currentQuestionEl.textContent = (idx + 1).toString();
    questionContainer.innerHTML =
        `<h3>${q}</h3>` +
        o
            .map(
                (opt, i) => `
      <label>
        <input type="radio" name="opt" value="${i}"/>
        ${opt}
      </label>
    `
            )
            .join("");
    nextBtn.disabled = true;
    selected = null;

    // attach listeners
    [...questionContainer.querySelectorAll('input[name="opt"]')].forEach((inp) => {
        inp.addEventListener("change", (e) => {
            selected = parseInt(e.target.value, 10);
            nextBtn.disabled = false;
        });
    });
}

function startTimer() {
    stopTimer();
    timeLeft = 25;
    timerEl.textContent = `${timeLeft}s`;
    timerEl.classList.remove("danger");
    timer = setInterval(() => {
        timeLeft--;
        if (timeLeft <= 7) {
            timerEl.classList.add("danger");
        }
        if (timeLeft <= 0) {
            stopTimer();
            validateAndNext(true);
            return;
        }
        timerEl.textContent = `${timeLeft}s`;
    }, 1000);
}
function stopTimer() {
    if (timer) {
        clearInterval(timer);
        timer = null;
    }
}

function validateAndNext(auto = false) {
    const correct = QUESTIONS[mode][idx].c;
    const labels = questionContainer.querySelectorAll("label");
    labels.forEach((lab, i) => {
        if (i === correct) lab.classList.add("correct");
    });
    if (selected !== null && selected !== correct) {
        labels[selected].classList.add("incorrect");
    }
    if (!auto && selected === correct) {
        score++;
    }
    nextBtn.disabled = true;

    setTimeout(() => {
        idx++;
        if (idx >= QUESTIONS[mode].length) {
            endQuiz();
        } else {
            renderQuestion();
            startTimer();
        }
    }, 700);
}

nextBtn.addEventListener("click", () => {
    stopTimer();
    validateAndNext(false);
});

function endQuiz() {
    quizEl.classList.add("hidden");
    resultEl.classList.remove("hidden");
    scoreEl.textContent = score;
    const total = QUESTIONS[mode].length;
    let msg = "";
    const ratio = score / total;
    if (ratio === 1) {
        msg = "Parfait ! Maîtrise totale du mode 👏";
    } else if (ratio >= 0.8) {
        msg = "Excellent niveau, presque sans faute 💪";
    } else if (ratio >= 0.6) {
        msg = "Bien joué ! Quelques points à consolider ✅";
    } else {
        msg = "Courage ! Revois les notions et réessaie 📚";
    }
    resultMsg.textContent = msg;
}

function goHome() {
    stopTimer();
    quizEl.classList.add("hidden");
    resultEl.classList.add("hidden");
    modeSelect.classList.remove("hidden");
}
function restartQuiz() {
    startMode(mode);
}

// Expose pour les boutons inline
window.startMode = startMode;
window.goHome = goHome;
window.restartQuiz = restartQuiz;
