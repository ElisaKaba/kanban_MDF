"use client";

import { useMemo, useState } from "react";

type Priority = "Important" | "Moyen" | "Validé";
type ViewMode = "kanban" | "calendar";

type Task = {
  id: string;
  title: string;
  description: string;
  referent: string;
  period: string;
  priority: Priority;
  type: string;
  icon: string;
};

type Column = {
  title: string;
  subtitle: string;
  emoji: string;
  gradient: string;
  bg: string;
  tasks: Task[];
};

type Columns = Record<string, Column>;

type DraggedTask = {
  task: Task;
  sourceColumnId: string;
};

type RoadmapItem = {
  month: string;
  label: string;
  text: string;
  color: string;
};

type CalendarItem = {
  month: string;
  items: string[];
};

const initialColumns: Columns = {
  ready: {
    title: "✅ Déjà validé",
    subtitle: "Ce qui est posé et ne bouge plus",
    emoji: "✅",
    gradient: "from-emerald-400 via-teal-300 to-cyan-300",
    bg: "bg-emerald-50",
    tasks: [
      {
        id: "stack-validee",
        title: "Stack React + Strapi validée",
        description:
          "Le site sera développé en React avec Strapi pour gérer les contenus, événements et inscriptions.",
        referent: "Équipe projet",
        period: "Mai 2026",
        priority: "Validé",
        type: "Décision",
        icon: "🧱",
      },
      {
        id: "besoins-definis",
        title: "Besoins fonctionnels définis",
        description:
          "Site public, événements, inscriptions aux activités, contenus administrables et suivi des informations.",
        referent: "Équipe projet",
        period: "Mai 2026",
        priority: "Validé",
        type: "Cadrage",
        icon: "🎯",
      },
      {
        id: "charte",
        title: "Charte graphique disponible",
        description:
          "Les éléments visuels de la Maison des Femmes sont disponibles pour guider le design du site.",
        referent: "Équipe",
        period: "Mai 2026",
        priority: "Validé",
        type: "Identité",
        icon: "🎨",
      },
    ],
  },
  prepare: {
    title: "🌱 À préparer",
    subtitle: "Ce que l’équipe fournit au dev",
    emoji: "🌱",
    gradient: "from-pink-400 via-rose-300 to-orange-300",
    bg: "bg-rose-50",
    tasks: [
      {
        id: "contenus-pages",
        title: "Contenus des pages",
        description:
          "Textes pour l’accueil, les ateliers, les permanences, nous soutenir, qui sommes-nous et contact.",
        referent: "Équipe",
        period: "Fin mai → juin 2026",
        priority: "Important",
        type: "Contenus",
        icon: "✍️",
      },
      {
        id: "fiches-activites",
        title: "Fiches activités",
        description:
          "Titre, description, date, lieu, capacité, inscription, public concerné et informations pratiques.",
        referent: "Équipe",
        period: "Juin 2026",
        priority: "Important",
        type: "Activités",
        icon: "🧩",
      },
      {
        id: "visuels",
        title: "Visuels du site",
        description:
          "Photos, illustrations, pictogrammes et éléments graphiques cohérents avec la Maison des Femmes.",
        referent: "Équipe",
        period: "Juin 2026",
        priority: "Moyen",
        type: "Graphisme",
        icon: "🖼️",
      },
    ],
  },
  build: {
    title: "🚀 En construction",
    subtitle: "Le dev construit le produit",
    emoji: "🚀",
    gradient: "from-amber-300 via-orange-300 to-fuchsia-300",
    bg: "bg-amber-50",
    tasks: [
      {
        id: "front-react",
        title: "Développement du site React",
        description:
          "Pages publiques, composants visuels, navigation, responsive mobile et expérience utilisateur.",
        referent: "Dev",
        period: "Juin → juillet 2026",
        priority: "Important",
        type: "React",
        icon: "⚛️",
      },
      {
        id: "strapi-collections",
        title: "Collections Strapi",
        description:
          "Pages, actualités, événements, activités, permanences, partenaires et contenus éditoriaux.",
        referent: "Dev",
        period: "Juin → juillet 2026",
        priority: "Important",
        type: "Strapi",
        icon: "⚙️",
      },
      {
        id: "bdd-events",
        title: "Base événements",
        description:
          "Dates, lieux, capacités, statuts, inscriptions associées et gestion des places.",
        referent: "Dev",
        period: "Juillet 2026",
        priority: "Important",
        type: "Base de données",
        icon: "🗄️",
      },
      {
        id: "inscriptions",
        title: "Inscriptions aux activités",
        description:
          "Formulaire, confirmation, suivi des places et stockage des demandes d’inscription.",
        referent: "Dev + équipe",
        period: "Juillet → août 2026",
        priority: "Important",
        type: "Fonctionnalité",
        icon: "📝",
      },
    ],
  },
  test: {
    title: "🔍 À tester",
    subtitle: "On vérifie que tout marche vraiment",
    emoji: "🔍",
    gradient: "from-blue-400 via-sky-300 to-indigo-300",
    bg: "bg-blue-50",
    tasks: [
      {
        id: "test-mobile",
        title: "Affichage mobile",
        description:
          "Tester menus, boutons, formulaires, lisibilité et pages longues sur téléphone.",
        referent: "Équipe",
        period: "Août 2026",
        priority: "Important",
        type: "Test utilisateur",
        icon: "📱",
      },
      {
        id: "test-inscription",
        title: "Parcours inscription",
        description:
          "Tester inscription simple, activité complète, confirmation et réception des informations.",
        referent: "Équipe",
        period: "Août → septembre 2026",
        priority: "Important",
        type: "Test fonctionnel",
        icon: "🎟️",
      },
      {
        id: "test-cms",
        title: "Mise à jour via Strapi",
        description:
          "Vérifier qu’une personne non technique peut ajouter une actualité ou modifier une activité.",
        referent: "Équipe",
        period: "Septembre 2026",
        priority: "Important",
        type: "CMS",
        icon: "🛠️",
      },
    ],
  },
  validate: {
    title: "💜 À valider",
    subtitle: "Décisions finales avant publication",
    emoji: "💜",
    gradient: "from-violet-400 via-purple-300 to-pink-300",
    bg: "bg-violet-50",
    tasks: [
      {
        id: "validation-design",
        title: "Rendu graphique",
        description:
          "Valider que le site est chaleureux, clair, lisible et cohérent avec l’identité de l’association.",
        referent: "Équipe + dev",
        period: "Juillet → août 2026",
        priority: "Important",
        type: "Validation",
        icon: "💅",
      },
      {
        id: "validation-rgpd",
        title: "Données collectées",
        description:
          "Vérifier les informations demandées lors des inscriptions et les règles de conservation.",
        referent: "Équipe + dev",
        period: "Septembre 2026",
        priority: "Important",
        type: "Données",
        icon: "🔐",
      },
      {
        id: "validation-publication",
        title: "Mise en ligne",
        description:
          "Relire les pages, vérifier les liens, les formulaires, les contenus et les informations de contact.",
        referent: "Équipe",
        period: "Septembre 2026",
        priority: "Important",
        type: "Publication",
        icon: "🌍",
      },
    ],
  },
};

const roadmap: RoadmapItem[] = [
  { month: "Mai", label: "Validé", text: "Stack, besoins, charte", color: "bg-emerald-400" },
  { month: "Juin", label: "Préparation", text: "Contenus & structure", color: "bg-rose-400" },
  { month: "Juillet", label: "Build", text: "React, Strapi, BDD", color: "bg-orange-400" },
  { month: "Août", label: "Fonctions", text: "Inscriptions & mobile", color: "bg-sky-400" },
  { month: "Septembre", label: "Tests", text: "RGPD & mise en ligne", color: "bg-violet-400" },
  { month: "Octobre", label: "Amélioration", text: "Retours terrain", color: "bg-fuchsia-400" },
];

const calendarItems: CalendarItem[] = [
  { month: "Mai 2026", items: ["Stack validée", "Besoins définis", "Charte disponible"] },
  { month: "Juin 2026", items: ["Contenus des pages", "Fiches activités", "Visuels"] },
  { month: "Juillet 2026", items: ["Site React", "Collections Strapi", "Base événements"] },
  { month: "Août 2026", items: ["Inscriptions", "Tests mobile", "Validation design"] },
  { month: "Septembre 2026", items: ["Tests inscriptions", "Test CMS", "Validation RGPD", "Mise en ligne"] },
  { month: "Octobre 2026", items: ["Retours bénévoles", "Ajustements", "Évolutions"] },
];

export default function Page() {
  const [columns, setColumns] = useState<Columns>(initialColumns);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [draggedTask, setDraggedTask] = useState<DraggedTask | null>(null);
  const [view, setView] = useState<ViewMode>("kanban");

  const allTasks = useMemo(() => {
    return Object.values(columns).flatMap((column) => column.tasks);
  }, [columns]);

  function handleDragStart(task: Task, sourceColumnId: string) {
    setDraggedTask({ task, sourceColumnId });
  }

  function handleDrop(targetColumnId: string) {
    if (!draggedTask) return;

    const { task, sourceColumnId } = draggedTask;

    if (sourceColumnId === targetColumnId) {
      setDraggedTask(null);
      return;
    }

    setColumns((previous) => ({
      ...previous,
      [sourceColumnId]: {
        ...previous[sourceColumnId],
        tasks: previous[sourceColumnId].tasks.filter((item) => item.id !== task.id),
      },
      [targetColumnId]: {
        ...previous[targetColumnId],
        tasks: [...previous[targetColumnId].tasks, task],
      },
    }));

    setDraggedTask(null);
  }

  function priorityClass(priority: Priority) {
    if (priority === "Important") {
      return "bg-pink-100 text-pink-700 ring-pink-200";
    }

    if (priority === "Validé") {
      return "bg-emerald-100 text-emerald-700 ring-emerald-200";
    }

    return "bg-amber-100 text-amber-700 ring-amber-200";
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#fff7ed] text-slate-800">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-pink-300/40 blur-3xl" />
        <div className="absolute right-10 top-20 h-96 w-96 rounded-full bg-violet-300/40 blur-3xl" />
        <div className="absolute bottom-10 left-1/3 h-80 w-80 rounded-full bg-sky-300/40 blur-3xl" />
      </div>

      <div className="mx-auto max-w-[1600px] p-3 sm:p-4 md:p-6">
        <header className="mb-6 overflow-hidden rounded-[2rem] bg-white shadow-xl ring-1 ring-black/5 md:mb-8 md:rounded-[2.5rem]">
          <div className="bg-gradient-to-r from-[#8E5C6D] via-[#D96C91] to-[#F0A15D] px-5 py-6 text-white md:px-8 md:py-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="mb-4 inline-flex rounded-full bg-white/20 px-4 py-1 text-sm font-semibold backdrop-blur">
                  ✨ Pilotage projet — React + Strapi
                </p>

                <h1 className="text-3xl font-black leading-tight sm:text-4xl md:text-5xl xl:text-6xl">
                  Kanban Maison des Femmes
                </h1>

                <p className="mt-4 max-w-4xl text-base leading-7 text-white/90 md:text-lg md:leading-8">
                  Un tableau coloré, simple et vivant pour suivre le site, Strapi, les événements et les inscriptions aux activités.
                </p>
              </div>

              <div className="flex w-full rounded-2xl bg-white/20 p-1 backdrop-blur sm:w-fit">
                <button
                  type="button"
                  onClick={() => setView("kanban")}
                  className={`flex-1 rounded-xl px-4 py-3 text-sm font-bold transition sm:flex-none sm:px-5 ${
                    view === "kanban" ? "bg-white text-[#8E5C6D] shadow-lg" : "text-white"
                  }`}
                >
                  🧩 Kanban
                </button>

                <button
                  type="button"
                  onClick={() => setView("calendar")}
                  className={`flex-1 rounded-xl px-4 py-3 text-sm font-bold transition sm:flex-none sm:px-5 ${
                    view === "calendar" ? "bg-white text-[#8E5C6D] shadow-lg" : "text-white"
                  }`}
                >
                  📅 Calendrier
                </button>
              </div>
            </div>
          </div>
        </header>

        <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:mb-8 md:gap-5">
          <InfoCard icon="🌐" title="Site React" text="Interface publique claire et responsive." />
          <InfoCard icon="⚙️" title="Strapi" text="CMS pour gérer contenus, événements et activités." />
          <InfoCard icon="🗄️" title="Base de données" text="Événements, capacités, places et inscriptions." />
          <InfoCard icon="👥" title="Équipe" text="Contenus, retours, tests et validations." />
        </section>

        <section className="mb-6 rounded-[1.5rem] bg-white p-5 shadow-xl ring-1 ring-black/5 md:mb-8 md:rounded-[2.5rem] md:p-6">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-2xl font-black">🗺️ Roadmap colorée</h2>
            <span className="w-fit rounded-full bg-pink-100 px-4 py-2 text-sm font-bold text-pink-700">
              Mai → Octobre 2026
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {roadmap.map((step) => (
              <div key={step.month} className="rounded-[1.5rem] bg-slate-50 p-4 shadow-sm ring-1 ring-black/5 md:rounded-[1.75rem]">
                <div className={`mb-4 h-3 rounded-full ${step.color}`} />
                <p className="text-sm font-black uppercase tracking-wide text-slate-500">{step.month}</p>
                <h3 className="mt-2 text-lg font-black">{step.label}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        {view === "kanban" && (
          <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-5">
            {Object.entries(columns).map(([columnId, column]) => (
              <div
                key={columnId}
                onDragOver={(event) => event.preventDefault()}
                onDrop={() => handleDrop(columnId)}
                className={`min-h-[520px] overflow-hidden rounded-[1.5rem] ${column.bg} shadow-xl ring-1 ring-black/5 md:min-h-[650px] md:rounded-[2rem]`}
              >
                <div className={`bg-gradient-to-r ${column.gradient} p-5 text-white`}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="mb-2 text-4xl">{column.emoji}</div>
                      <h2 className="text-xl font-black">{column.title}</h2>
                      <p className="mt-1 text-sm font-medium text-white/90">{column.subtitle}</p>
                    </div>

                    <span className="rounded-full bg-white/25 px-3 py-1 text-sm font-black backdrop-blur">
                      {column.tasks.length}
                    </span>
                  </div>
                </div>

                <div className="space-y-4 p-4">
                  {column.tasks.map((task) => (
                    <button
                      key={task.id}
                      type="button"
                      draggable
                      onDragStart={() => handleDragStart(task, columnId)}
                      onClick={() => setSelectedTask(task)}
                      className="group w-full cursor-grab rounded-[1.5rem] bg-white p-4 text-left shadow-md ring-1 ring-black/5 transition duration-200 hover:-translate-y-1 hover:shadow-2xl active:cursor-grabbing md:rounded-[1.75rem] md:p-5"
                    >
                      <div className="mb-4 flex items-start justify-between gap-3">
                        <div className="flex gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-2xl transition group-hover:scale-110">
                            {task.icon}
                          </div>

                          <div>
                            <h3 className="font-black leading-6 text-slate-800">{task.title}</h3>
                            <p className="mt-1 text-xs font-bold uppercase tracking-wide text-slate-400">{task.type}</p>
                          </div>
                        </div>

                        <span className={`whitespace-nowrap rounded-full px-2 py-1 text-xs font-black ring-1 ${priorityClass(task.priority)}`}>
                          {task.priority}
                        </span>
                      </div>

                      <p className="text-sm leading-6 text-slate-600">{task.description}</p>

                      <div className="mt-4 grid gap-2 text-sm text-slate-600">
                        <p className="rounded-2xl bg-slate-50 px-3 py-2">👤 {task.referent}</p>
                        <p className="rounded-2xl bg-slate-50 px-3 py-2">📅 {task.period}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </section>
        )}

        {view === "calendar" && (
          <section className="rounded-[1.5rem] bg-white p-5 shadow-xl ring-1 ring-black/5 md:rounded-[2.5rem] md:p-6">
            <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-3xl font-black">📅 Vue calendrier</h2>
                <p className="mt-2 text-slate-600">Une lecture simple par mois, pour suivre le rythme du projet.</p>
              </div>

              <p className="w-fit rounded-full bg-violet-100 px-4 py-2 text-sm font-black text-violet-700">
                {allTasks.length} actions suivies
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {calendarItems.map((month, index) => (
                <div key={month.month} className="overflow-hidden rounded-[1.5rem] bg-slate-50 shadow-md ring-1 ring-black/5 md:rounded-[2rem]">
                  <div className={`h-3 ${roadmap[index]?.color ?? "bg-pink-400"}`} />

                  <div className="p-5">
                    <h3 className="text-xl font-black text-[#8E5C6D]">{month.month}</h3>

                    <div className="mt-4 space-y-3">
                      {month.items.map((item) => (
                        <div key={item} className="rounded-2xl bg-white p-4 text-sm font-medium shadow-sm ring-1 ring-black/5">
                          ✦ {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {selectedTask && (
          <div className="fixed inset-x-3 bottom-3 z-50 max-h-[85vh] overflow-y-auto rounded-[2rem] bg-white shadow-2xl ring-1 ring-black/10 sm:left-auto sm:right-6 sm:w-[390px]">
            <div className="bg-gradient-to-r from-[#8E5C6D] to-[#F0A15D] p-5 text-white">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.16em] text-white/80">Détail de l’action</p>
                  <h3 className="mt-2 text-2xl font-black">{selectedTask.icon} {selectedTask.title}</h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedTask(null)}
                  className="rounded-full bg-white/20 px-3 py-1 text-sm font-black"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-6">
              <p className="text-sm leading-6 text-slate-600">{selectedTask.description}</p>

              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <DetailBox color="bg-pink-50" title="👤 Référent" value={selectedTask.referent} />
                <DetailBox color="bg-amber-50" title="📅 Période" value={selectedTask.period} />
                <DetailBox color="bg-violet-50" title="🏷️ Catégorie" value={selectedTask.type} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

type InfoCardProps = {
  icon: string;
  title: string;
  text: string;
};

function InfoCard({ icon, title, text }: InfoCardProps) {
  return (
    <div className="rounded-[1.5rem] bg-white p-5 shadow-lg ring-1 ring-black/5 md:rounded-[2rem] md:p-6">
      <div className="text-4xl">{icon}</div>
      <h3 className="mt-4 text-xl font-black">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{text}</p>
    </div>
  );
}

type DetailBoxProps = {
  color: string;
  title: string;
  value: string;
};

function DetailBox({ color, title, value }: DetailBoxProps) {
  return (
    <div className={`rounded-2xl ${color} p-4`}>
      <p className="font-black">{title}</p>
      <p>{value}</p>
    </div>
  );
}
