// Español: traducción de en.mjs, que es la referencia. Mismas claves y mismos {marcadores}.
export default {
  // the pane, its slash command, the status line
  title: 'Đài Chỉ Huy',
  cmdDescription: 'Abre el panel de Đài Chỉ Huy: sesiones, alertas y limpieza de conversaciones viejas',
  cmdOpened: 'Se abrió el panel de Đài Chỉ Huy.',
  statusLine: 'Đài Chỉ Huy ⚠ crítico {crit} · aviso {warn}',

  // session states
  stStopped: 'DETENIDA',
  stDead: 'MUERTA',
  stBusy: 'OCUPADA',
  stShell: 'TAREA',
  stWaiting: 'ESPERANDO',
  stIdle: 'LIBRE',

  // the quota bars above the chat box
  quota5h: 'Cuota de 5 h',
  quotaWeek: 'Cuota semanal',
  quotaWaiting: 'esperando el primer turno',
  quotaReset: 'se reinicia en {t}',

  // the work card the agent writes before a rotation
  cardIntro: 'El relevo es una FICHA DE TRABAJO para el siguiente paso, de unos 4 KB como máximo, para que un agente nuevo (sin el historial del chat) pueda empezar a trabajar en 1 o 2 minutos:',
  cardNext: '1. Siguiente: el próximo paso concreto (objetivo, archivos que hay que crear o editar, cuándo está terminado: comando de comprobación + criterio para darlo por bueno). Si estás esperando al usuario, escribe "ESPERANDO AL USUARIO" y la pregunta que le hiciste.',
  cardRead: '2. Leer: exactamente los archivos / funciones / líneas (offset–limit) que necesita ese paso, más el archivo de resumen de la API si lo hay. Escribe "No hace falta leer": lo que esta ficha ya cubre (relevos anteriores, código que no tiene que ver).',
  cardState: '3. Estado: lo que terminó el paso anterior (1 a 3 líneas), el trabajo en curso y los procesos en segundo plano que siguen corriendo (PID, comando, log).',
  cardNotes: '4. Notas: las reglas del usuario que siguen vigentes y las trampas de este paso, con rutas completas. No copies la historia de las vidas anteriores (ya está en las notas del proyecto).',

  // asking for the handoff at the end of a turn
  rotateHead: '[Đài Chỉ Huy · rotación automática] El contexto de esta sesión llegó a {ctx}, en la marca de {k}k.',
  rotateWrite: 'Antes de que se abra un chat nuevo, escribe el relevo en el archivo `{file}` (crea la carpeta si hace falta). Escribe solo ese archivo y no hagas nada más en este turno.',
  rotateDone: 'Cuando termines, responde con una sola línea exacta: RELEVO ESCRITO.',

  // asking for it after a tool result, in the middle of a long turn
  midHead: '[Đài Chỉ Huy · rotación automática] El contexto de esta sesión llegó a {ctx} a mitad de un turno, pasada la marca de {k}k.',
  midStop: 'Lleva el trabajo actual a un punto seguro para parar: no dejes un archivo a medio editar; deja terminar un build o una prueba que estén corriendo, o anota su estado; deja vivos los procesos en segundo plano que deben seguir y anota su PID y su comando.',
  midWrite: 'Después escribe el relevo en el archivo `{file}` (crea la carpeta si hace falta).',
  midDone: 'Cuando termines, cierra el turno con una sola línea exacta: RELEVO ESCRITO. No empieces trabajo nuevo: se abre solo un chat nuevo, lee ese archivo y sigue.',

  // the first prompt of the new chat
  resumeHead: '[Đài Chỉ Huy · rotación automática] Este chat continúa la sesión "{name}" (vida {life}), abierto automáticamente después de que el chat anterior {why}.',
  resumeRead: 'Lee el relevo `{file}` y sigue desde su sección "Siguiente". Lee solo lo que lista su sección "Leer"; no leas relevos anteriores.',
  resumeWait: 'Si el relevo dice ESPERANDO AL USUARIO, o no queda trabajo, resume en pocas líneas cómo están las cosas y espera al usuario.',
  selfRotate: 'Cambiar de chat por tu cuenta: cuando acabes de TERMINAR un paso y el contexto esté en ≥ ~200k (o el siguiente paso necesite leer cosas muy distintas), escribe la ficha de trabajo del siguiente paso (secciones: Siguiente / Leer / Estado / Notas) en `~/.claude/dai-chi-huy/request/$CLAUDE_CODE_SESSION_ID.md` y cierra el turno con una línea; al terminar el turno, el mod abre un chat nuevo que sigue (necesita un contexto ≥ 120k). No esperes a la marca fija de rotación en medio de un paso.',
  whyMark: 'llegó a la marca de {k}k',
  whySelf: 'hizo el relevo por su cuenta en {ctx}',
  logLife: 'vida {from} → {to}',

  // toasts about rotation
  toastRotate: 'El contexto {ctx} llegó a la marca de {k}k: el agente escribe un relevo y después se abre solo un chat nuevo.',
  toastRotateMid: 'El contexto {ctx} llegó a la marca de {k}k: el agente para en un punto seguro y escribe un relevo, y después se abre solo un chat nuevo.',
  blocked: 'Todavía no se pudo rotar: Claude Code no deja que el mod envíe mensajes (casi siempre porque acabas de pulsar Detener). Envía cualquier mensaje; cuando termine ese turno, el mod lo vuelve a intentar.',
  toastAborted: 'Rotación automática detenida (se interrumpió el turno del relevo).',
  toastNoFile: 'El agente no escribió el archivo del relevo: no hay rotación; el mod lo vuelve a intentar cuando el contexto crezca 30k más.',
  toastPressEnter: 'Se abrió el chat nuevo, pero Claude Code no dejó que el mod enviara el prompt: pulsa Enter para enviar el prompt que lee el relevo.',
  toastSmall: 'No se cambia de chat: el contexto es de solo {ctx}, menos de {min}k.',

  // the rule against subagents
  noAgents: 'Đài Chỉ Huy bloquea los subagentes y los agentes (Agent, Workflow). Haz todo el trabajo en la sesión principal; para lo que tarde mucho, usa un comando en segundo plano (run_in_background).',

  // alert levels
  sevCrit: 'CRÍTICO',
  sevWarn: 'AVISO',
  sevInfo: 'INFO',

  // reading, scanning, deleting
  errRead: 'No se pudieron leer los datos: {err}',
  scanning: 'Revisando ~/.claude/projects…',
  errScan: 'Falló la revisión: {err}',
  deleting: 'Borrando {n} conversación(es)…',
  deleted: 'Se borraron {n} conversación(es) y se liberaron {size}.',
  skipped: 'Omitidas: {list}',
  logAt: 'Log: {path}',
  errDelete: 'Falló el borrado: {err}',

  // ⏻ stop, and opening a session
  stopNotIdle: 'No se detuvo: {name} ya no está libre.',
  stopChanged: 'No se detuvo: la sesión cambió.',
  stopFailed: 'No se pudo detener {name}: {err}',
  stopped: 'Se detuvo {name} y se liberaron ~{mem}.',
  stoppedApp: 'Envíale un mensaje a esa sesión y la app la vuelve a abrir.',
  stoppedTerm: 'Haz clic en el nombre de la sesión para abrirla otra vez en una ventana nueva de la terminal.',
  jumpSelf: 'Esta es la sesión que tienes abierta.',
  jumpAppFail: 'No se pudo abrir la sesión {name}.',
  jumpOtherWindow: '{name} está abierta en otra ventana de la terminal (pid {pid}).',
  jumpReopened: 'Se abrió otra vez {name} en una ventana nueva de la terminal.',
  jumpCopied: 'No se pudo abrir una ventana de la terminal para {name}: se copió el comando claude --resume.',

  // the pane's top bar and tabs
  nBusy: '{n} ocupada(s)',
  nJob: '{n} tarea(s)',
  nWaiting: '{n} esperando',
  nIdle: '{n} libre(s)',
  nStopped: '{n} detenida(s)',
  nDead: '{n} muerta(s)',
  diskFree: '{free} libres / {total}',
  updatedAgo: 'actualizado hace {t}',
  reading: 'leyendo…',
  tabTeam: 'Sesiones',
  tabAlerts: 'Alertas',
  tabClean: '🧹 Limpieza',
  refresh: 'Actualizar',

  // the Sessions tab
  noSessions: 'No hay sesiones registradas.',
  readingSessions: 'Leyendo ~/.claude/sessions…',
  life: 'vida {n}',
  thisSession: 'esta sesión',
  modDead: 'el mod no está corriendo',
  collapse: '▴ menos',
  details: 'ⓘ detalles',
  stop: '⏻ detener',
  stopAsk: '¿Detener esta sesión y liberar ~{mem} de RAM?',
  stopAskApp: 'El chat se conserva: envíale un mensaje y la app lo vuelve a abrir.',
  stopAskTerm: 'El chat se conserva: haz clic en el nombre de la sesión para abrirla otra vez en una ventana nueva de la terminal. Su pestaña vieja de la terminal se va a congelar; ciérrala sin más.',
  stopAskJobs: '{n} tarea(s) en segundo plano siguen corriendo.',
  yesStop: 'Sí, detener',
  cancel: 'Cancelar',
  ownMark: 'marca propia',
  autoOn: '🔄 rotación automática',
  autoOff: 'rotación automática apagada',
  nBgJobs: '{n} tarea(s) en segundo plano',
  active: 'activa {t}',
  ago: 'hace {t}',
  request: 'Pedido:',
  report: 'Informe:',
  jobLine: 'tarea {name} · pid {pid} · {mem} · corriendo {t}',
  markLabel: 'Marca de rotación de esta sesión:',
  autoLabel: 'Rotación automática en la marca:',
  on: 'Sí',
  off: 'No',
  lastHandoff: 'Último relevo (hace {t}):',
  copiedResume: 'Se copió el comando claude --resume',
  copyResume: 'Copiar el comando para retomar',
  rotateLog: 'Registro de rotaciones',

  // the Alerts tab
  noAlerts: 'No hay alertas. ✓',
  thresholds: 'Umbrales: rotar {rotate}k · avisar {warn}k · RAM {mem} MB · en silencio {quiet}′ (marcas por sesión: ⓘ detalles en la pestaña Sesiones)',

  // the Cleanup tab
  scanningShort: 'Revisando…',
  convs: 'Conversaciones:',
  total: 'total',
  olderThan: 'Con más de {n} días (se pueden borrar):',
  picked: 'Seleccionadas:',
  autoDelete: 'Claude Code las borra solo después de {d} días (cleanupPeriodDays{def}). 🟢 = corriendo, 🛡 = escrita en las últimas {h} horas: nunca se borran.',
  isDefault: ', el valor por defecto',
  pickOlder: 'Seleccionar las de más de {n} días',
  pickNone: 'Quitar la selección',
  sortBy: 'Orden: {by}',
  sortSize: 'tamaño',
  sortOld: 'más viejas',
  sortProject: 'proyecto',
  deleteN: 'Borrar {n} seleccionada(s)',
  confirmDelete: '¿Borrar para siempre {n} conversación(es) ({size})?',
  confirmNote: 'Nada va a la Papelera de reciclaje; `claude --resume` ya no podrá abrir esas sesiones. Las sesiones que están corriendo y los archivos escritos en las últimas {h} horas se vuelven a revisar en el disco y se omiten.',
  yesDelete: 'Sí, borrar',
  empty: '(vacío)',
  more: '… y {n} conversaciones más (cambia el orden para verlas)',

  // scripts/collect.mjs: what a session is doing, alerts, cleanup
  bg: '[segundo plano]',
  disk: 'disco',
  diskCrit: 'solo quedan {free} libres: borra conversaciones viejas en la pestaña 🧹 Limpieza',
  diskLow: '{free} libres (< 10%): pestaña 🧹 Limpieza',
  aDead: 'la sesión está muerta pero sigue registrada (pid {pid})',
  aModDead: 'el mod Đài Chỉ Huy no está corriendo en esta sesión: no va a rotar por su cuenta. Cuando la sesión esté libre: ⏻ detenla y después envíale un mensaje para que el mod se vuelva a cargar',
  aCtxOver: 'contexto {ctx} ≥ marca de rotación {rotate}',
  aCtxNear: 'contexto {ctx}: rotación pronto (aviso en {warn})',
  aRam: 'RAM {mem}: hora de hacer /clear o rotar',
  aLongTool: 'herramienta corriendo hace {mins}′: {tool} {text}',
  aQuiet: 'ocupada pero en silencio hace {mins}′ (¿trabada? ¿esperando un permiso?)',
  aErrors: '{n} errores de herramientas en los últimos 30′',
  aIdle: 'libre hace {t}: disponible para trabajo nuevo',
  aSameFile: 'el mismo archivo se editó dentro de 60′: {path}',
  subOnly: '(solo quedan carpetas secundarias: subagents / tool-results)',
  delRunning: '{id} está corriendo: omitida',
  delRecent: '{id} se acaba de escribir: omitida',
}
