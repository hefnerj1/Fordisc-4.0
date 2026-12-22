export type InterfaceLanguage = 'en' | 'es';

export const INTERFACE_LANGUAGE_STORAGE_KEY = 'fd4.interface_language';

export function readStoredInterfaceLanguage(): InterfaceLanguage {
  if (typeof window === 'undefined') return 'en';
  try {
    return window.localStorage.getItem(INTERFACE_LANGUAGE_STORAGE_KEY) === 'es' ? 'es' : 'en';
  } catch {
    return 'en';
  }
}

export function persistInterfaceLanguage(language: InterfaceLanguage) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(INTERFACE_LANGUAGE_STORAGE_KEY, language);
  } catch {
    // The language toggle still works for the current session when storage is unavailable.
  }
}

type TranslationRecord = {
  en: string;
  es: string;
};

export const TRANSLATIONS_BY_KEY: Record<string, TranslationRecord> = {
  "availability.minimum_groups": {
    "en": "Groups below the minimum:",
    "es": "Grupos por debajo del mínimo:"
  },
  "availability.minimum_values": {
    "en": "Minimum recorded values:",
    "es": "Mínimo de valores registrados:"
  },
  "availability.review": {
    "en": "If appropriate, review the included measurements or use Stepwise selection. Stepwise does not guarantee that every selected group can be analyzed.",
    "es": "Si corresponde, revise las mediciones incluidas o utilice la selección por pasos. La selección por pasos no garantiza que todos los grupos seleccionados puedan analizarse."
  },
  "availability.title": {
    "en": "Reference data availability",
    "es": "Disponibilidad de datos de referencia"
  },
  "availability.group_counts": {
    "en": "Reference counts by group",
    "es": "Número de individuos de referencia por grupo"
  },
  "availability.counts_fallback": {
    "en": "Reference individuals complete for the measurements in this check",
    "es": "Individuos de referencia con todas las mediciones evaluadas"
  },
  "availability.omitted": {
    "en": "Measurements omitted from this analysis",
    "es": "Mediciones omitidas en este análisis"
  },
  "availability.recorded": {
    "en": "Recorded reference values for this measurement",
    "es": "Valores registrados de esta medición en la muestra de referencia"
  },
  "availability.values_unchanged": {
    "en": "Entered case values are unchanged.",
    "es": "Los valores introducidos del caso se conservan."
  },
  "availability.details": {
    "en": "Measurement details",
    "es": "Detalles de las mediciones"
  },
  "availability.too_few_recorded": {
    "en": "Groups with fewer than two recorded values:",
    "es": "Grupos con menos de dos valores registrados:"
  },
  "availability.insufficient": {
    "en": "Groups with insufficient data:",
    "es": "Grupos con datos insuficientes:"
  },
  "availability.restored": {
    "en": "Groups restored if omitted:",
    "es": "Grupos recuperados si se omite:"
  },
  "availability.additional": {
    "en": "Additional usable individuals if omitted:",
    "es": "Individuos utilizables adicionales si se omite:"
  },
  "availability.combination": {
    "en": "No single limiting measurement was identified. Missing values across the measurement combination can leave too few complete reference individuals.",
    "es": "No se identificó una única medición limitante. La combinación de valores ausentes puede dejar muy pocos individuos de referencia con todas las mediciones."
  },
  "availability.stage": {
    "en": "Complete reference individuals after standard measurement selection, before Stepwise and automatic outlier filtering",
    "es": "Individuos de referencia completos tras la selección estándar de mediciones, antes de la selección por pasos y del filtrado automático de valores atípicos"
  },
  "availability.outside_pool": {
    "en": "Omitted to increase the usable reference sample.",
    "es": "Omitida para aumentar la muestra de referencia utilizable."
  },
  "availability.sparse": {
    "en": "Fewer than nine reference individuals have this measurement in one or more selected groups.",
    "es": "En uno o más grupos seleccionados, menos de nueve individuos de referencia tienen esta medición."
  },
  "availability.excluded_summary": {
    "en": "Standard measurement selection excluded the measurements listed below.",
    "es": "La selección estándar excluyó las mediciones indicadas a continuación."
  },
  "availability.limited_summary": {
    "en": "The retained measurements limit the complete reference sample in one or more selected groups.",
    "es": "Las mediciones conservadas limitan la muestra de referencia completa en uno o más grupos seleccionados."
  },
  "availability.no_measurements": {
    "en": "No measurements remain after standard measurement selection. Review the exclusions below and choose different measurements or groups.",
    "es": "No quedan mediciones tras la selección estándar. Revise las exclusiones y elija otras mediciones o grupos."
  },
  "availability.too_few_groups": {
    "en": "Fewer than two selected groups have at least two complete reference individuals for the retained measurements. Review the usable counts and consider different measurements or groups.",
    "es": "Menos de dos grupos seleccionados tienen al menos dos individuos de referencia completos para las mediciones conservadas. Revise los recuentos utilizables y considere otras mediciones o grupos."
  },
  "availability.mow": {
    "en": "Midorbital width",
    "es": "Anchura medioorbitaria"
  },
  "availability.ufbr": {
    "en": "Upper facial breadth",
    "es": "Anchura facial superior"
  },
  "graph.sex_only": {
    "en": "Show sex only",
    "es": "Mostrar solo el sexo"
  },
  "graph.sex_only_note": {
    "en": "Reference points colored by sex; population summaries unchanged.",
    "es": "Puntos de referencia coloreados por sexo; resúmenes poblacionales sin cambios."
  },
  "graph.sex_unavailable": {
    "en": "Sex information is unavailable for this result. Re-run the analysis to enable this display.",
    "es": "Este resultado no incluye información sobre el sexo. Vuelva a ejecutar el análisis para habilitar esta vista."
  },
  "graph.sex_legend": {
    "en": "Reference points by sex",
    "es": "Puntos de referencia por sexo"
  },
  "graph.sex_female": {
    "en": "Female",
    "es": "Femenino"
  },
  "graph.sex_male": {
    "en": "Male",
    "es": "Masculino"
  },
  "graph.sex_unspecified": {
    "en": "Unspecified",
    "es": "Sin especificar"
  },
  "graph.sex_population_unchanged": {
    "en": "Population summaries unchanged.",
    "es": "Resúmenes poblacionales sin cambios."
  },
  "graph.sex_axes_unchanged": {
    "en": "Axes and results unchanged.",
    "es": "Ejes y resultados sin cambios."
  },
  "education.group_switching": {
    "en": "One classroom order can cover multiple groups. Use Institution above to switch between your group rosters.",
    "es": "Un solo pedido para una clase puede abarcar varios grupos. Use Institución, arriba, para cambiar entre las listas de integrantes de sus grupos."
  },
  "education.faculty_once": {
    "en": "When required, Faculty Pro is purchased once per instructor as an individual subscription that works across their groups.",
    "es": "Cuando se requiera, Pro para docentes se compra una sola vez por docente como suscripción individual válida para todos sus grupos."
  },
  "education.faculty_institution_waiver": {
    "en": "The faculty fee is waived through your active Institution access.",
    "es": "La cuota del docente queda exenta gracias a su acceso Institución activo."
  },
  "education.faculty_institution_expiry": {
    "en": "Institution coverage through:",
    "es": "Cobertura de Institución hasta:"
  },
  "education.faculty_institution_unavailable": {
    "en": "Institution access could not be verified. Select Refresh seats to check again. Student access remains available.",
    "es": "No se pudo verificar el acceso Institución. Seleccione Actualizar plazas para volver a comprobarlo. El acceso de nivel Estudiante sigue disponible."
  },
  "education.card_title": {
    "en": "Fordisc Education Institution",
    "es": "Fordisc Institución Educativa"
  },
  "education.faculty_plan_name": {
    "en": "FORDISC Education Institution — Faculty Pro",
    "es": "FORDISC Institución Educativa — Pro para docentes"
  },
  "education.student_subtotal": {
    "en": "Student seats subtotal for this group:",
    "es": "Subtotal de plazas de estudiantes de este grupo:"
  },
  "education.per_semester": {
    "en": "per semester",
    "es": "por semestre"
  },
  "education.faculty_price": {
    "en": "Faculty Pro: $100/year per instructor, waived with active Pro or Institution access.",
    "es": "Pro para docentes: $100 al año por docente, sin cargo con acceso Pro o Institución activo."
  },
  "education.faculty_included": {
    "en": "Faculty Pro is included in this organization subscription for the designated faculty member only.",
    "es": "Pro para docentes está incluido en esta suscripción de la organización únicamente para el docente designado."
  },
  "education.faculty_separate": {
    "en": "Faculty Pro is provided by your separate Pro subscription. Its existing expiration date is unchanged.",
    "es": "Su suscripción Pro individual proporciona el acceso Pro para docentes. Su fecha de vencimiento actual no cambia."
  },
  "education.faculty_not_included": {
    "en": "Faculty Pro is not included in this group subscription. One individual Pro subscription covers the instructor across their groups; active Pro or Institution access waives the faculty fee.",
    "es": "Pro para docentes no está incluido en la suscripción de este grupo. Una sola suscripción Pro individual cubre al docente en todos sus grupos; el acceso Pro o Institución activo exime de la cuota del docente."
  },
  "education.student_access": {
    "en": "Students receive Student access.",
    "es": "Los estudiantes reciben acceso de nivel Estudiante."
  },
  "education.invalid_faculty_pro_setting": {
    "en": "The faculty Pro setting must be true or false. Contact subscription support.",
    "es": "La configuración de Pro para docentes debe ser true o false. Comuníquese con el servicio de asistencia para suscripciones."
  },
  "education.selector_label": {
    "en": "Institution",
    "es": "Institución"
  },
  "education.personal_account": {
    "en": "Personal account",
    "es": "Cuenta personal"
  },
  "education.current_institution": {
    "en": "Current institution",
    "es": "Institución actual"
  },
  "education.load_more": {
    "en": "Load more institutions",
    "es": "Cargar más instituciones"
  },
  "education.retry_institutions": {
    "en": "Retry institutions",
    "es": "Volver a cargar instituciones"
  },
  "education.switching": {
    "en": "Switching institution…",
    "es": "Cambiando de institución…"
  },
  "education.memberships_failed": {
    "en": "Institution memberships could not be loaded. Select Retry institutions.",
    "es": "No se pudieron cargar las afiliaciones institucionales. Seleccione Volver a cargar instituciones."
  },
  "education.membership_choice": {
    "en": "Choose an institution from your existing memberships.",
    "es": "Elija una institución entre sus afiliaciones existentes."
  },
  "education.selection_failed": {
    "en": "The institution could not be selected. Try again or contact subscription support.",
    "es": "No se pudo seleccionar la institución. Inténtelo de nuevo o comuníquese con el servicio de asistencia para suscripciones."
  },
  "education.selection_updating": {
    "en": "Institution selection is still updating. Select Refresh access.",
    "es": "La selección de la institución aún se está actualizando. Seleccione Actualizar acceso."
  },
  "education.support_code": {
    "en": "Support code:",
    "es": "Código de asistencia:"
  },
  "education.invalid_instructor": {
    "en": "The instructor must be configured with their Clerk User ID (starting with user_), not an email address. Contact subscription support.",
    "es": "El docente debe configurarse con su ID de usuario de Clerk (que comienza por user_), no con una dirección de correo electrónico. Comuníquese con el servicio de asistencia para suscripciones."
  },
  "education.invalid_seat_limit": {
    "en": "The student seat limit must be a whole number from 1 to 19. Contact subscription support.",
    "es": "El límite de plazas de estudiantes debe ser un número entero entre 1 y 19. Comuníquese con el servicio de asistencia para suscripciones."
  },
  "education.inactive_subscription": {
    "en": "The Education Institution subscription is not marked active. Contact subscription support.",
    "es": "La suscripción de la institución educativa no está marcada como activa. Comuníquese con el servicio de asistencia para suscripciones."
  },
  "education.invalid_start": {
    "en": "The subscription start date is not valid. Contact subscription support to correct the date and time.",
    "es": "La fecha de inicio de la suscripción no es válida. Comuníquese con el servicio de asistencia para suscripciones para corregir la fecha y la hora."
  },
  "education.missing_expiration": {
    "en": "The Education Institution subscription needs an expiration date. Contact subscription support.",
    "es": "La suscripción de la institución educativa necesita una fecha de vencimiento. Comuníquese con el servicio de asistencia para suscripciones."
  },
  "education.invalid_expiration": {
    "en": "The subscription expiration date is not valid. Contact subscription support to correct the date and time.",
    "es": "La fecha de vencimiento de la suscripción no es válida. Comuníquese con el servicio de asistencia para suscripciones para corregir la fecha y la hora."
  },
  "education.organization_mismatch": {
    "en": "The subscription information does not match the selected institution. Select your institution again or contact subscription support.",
    "es": "La información de la suscripción no coincide con la institución seleccionada. Vuelva a seleccionar su institución o comuníquese con el servicio de asistencia para suscripciones."
  },
  "education.plan_name": {
    "en": "FORDISC Education Institution",
    "es": "FORDISC Institución Educativa"
  },
  "education.manage": {
    "en": "Manage Education Institution",
    "es": "Administrar la institución educativa"
  },
  "education.account": {
    "en": "Education Institution account",
    "es": "Cuenta de institución educativa"
  },
  "education.preview": {
    "en": "Education Institution plan",
    "es": "Plan de Institución Educativa"
  },
  "education.price": {
    "en": "$10/student/semester",
    "es": "$10/estudiante/semestre"
  },
  "education.description": {
    "en": "Classroom Student access in one order managed by the same instructor. Verified academic email required. Faculty Pro: $100/year per instructor, waived with active Pro or Institution access.",
    "es": "Acceso Estudiante para clases mediante un solo pedido administrado por el mismo docente. Se requiere un correo electrónico académico verificado. Pro para docentes: $100 al año por docente, sin cargo con acceso Pro o Institución activo."
  },
  "education.attention": {
    "en": "Education Institution access needs attention",
    "es": "El acceso de la institución educativa requiere atención"
  },
  "education.disabled": {
    "en": "Education Institution access is not enabled on this site. Contact subscription support.",
    "es": "El acceso de Institución Educativa no está habilitado en este sitio. Comuníquese con el servicio de asistencia para suscripciones."
  },
  "education.expired": {
    "en": "The Education Institution subscription has expired. Contact your instructor about renewal. Demo access remains available.",
    "es": "La suscripción de la institución educativa ha vencido. Consulte a su docente sobre la renovación. El acceso a la demostración sigue disponible."
  },
  "education.future": {
    "en": "The Education Institution subscription has not started yet. Contact your instructor to confirm the start date.",
    "es": "La suscripción de la institución educativa aún no ha comenzado. Consulte a su docente para confirmar la fecha de inicio."
  },
  "education.email": {
    "en": "Education Institution access requires a verified academic email approved for your institution. Add and verify it in your account profile, then select Refresh access. If your domain is not recognized, contact subscription support.",
    "es": "El acceso de Institución Educativa requiere un correo académico verificado y aceptado para su institución en FORDISC. Añádalo y verifíquelo en su perfil; después seleccione Actualizar acceso. Si su dominio no se reconoce, contacte al servicio de suscripciones."
  },
  "education.lookup": {
    "en": "Organization membership could not be checked. Select Refresh access. If access remains unavailable, contact subscription support.",
    "es": "No se pudo verificar la pertenencia a la organización. Seleccione Actualizar acceso. Si el acceso sigue sin estar disponible, comuníquese con el servicio de asistencia para suscripciones."
  },
  "education.instructor_setup": {
    "en": "The designated instructor account needs administrative setup. Contact subscription support.",
    "es": "La cuenta del docente designado requiere configuración administrativa. Comuníquese con el servicio de asistencia para suscripciones."
  },
  "education.seat_setup": {
    "en": "The organization seat limit needs administrative setup. Contact subscription support.",
    "es": "El límite de plazas de la organización requiere configuración administrativa. Comuníquese con el servicio de asistencia para suscripciones."
  },
  "education.over_capacity": {
    "en": "The organization has more student members than its configured seat allowance. Contact your instructor or subscription support.",
    "es": "La organización tiene más miembros estudiantes que plazas configuradas. Comuníquese con su docente o con el servicio de asistencia para suscripciones."
  },
  "education.membership": {
    "en": "Your membership in the active education organization could not be confirmed. Contact your instructor.",
    "es": "No se pudo confirmar su pertenencia a la organización educativa activa. Comuníquese con su docente."
  },
  "education.subscription_setup": {
    "en": "The Education Institution subscription needs administrative attention. Contact subscription support.",
    "es": "La suscripción de la institución educativa requiere atención administrativa. Comuníquese con el servicio de asistencia para suscripciones."
  },
  "education.invite": {
    "en": "Invite students using their approved academic email addresses. Each student must verify their own email and use their own account.",
    "es": "Invite a los estudiantes mediante sus direcciones de correo académico aprobadas. Cada estudiante debe verificar su propio correo electrónico y usar su propia cuenta."
  },
  "education.manager_only": {
    "en": "Only the designated instructor administrator can manage this education organization.",
    "es": "Solo el docente administrador designado puede administrar esta organización educativa."
  },
  "education.seats": {
    "en": "Education Institution seats",
    "es": "Plazas de la institución educativa"
  },
  "education.assigned": {
    "en": "Student seats assigned in this group:",
    "es": "Plazas de estudiantes asignadas en este grupo:"
  },
  "education.usage_unavailable": {
    "en": "Student seat usage is unavailable.",
    "es": "No está disponible el número de plazas de estudiantes utilizadas."
  },
  "education.instructor_excluded": {
    "en": "One faculty administrator is additional to the student seats; maximum 20 named users in this group.",
    "es": "Se incluye un docente administrador adicional a las plazas de estudiantes; un máximo de 20 usuarios nominales en este grupo."
  },
  "education.organization_expiry": {
    "en": "Organization access through:",
    "es": "Acceso de la organización hasta:"
  },
  "education.refresh_seats": {
    "en": "Refresh seats",
    "es": "Actualizar plazas"
  },
  "help.fdb_investigators_heading": {
    "en": "Investigators and other FDB contributors",
    "es": "Investigadores y otros colaboradores del FDB"
  },
  "help.graduate_research_assistants_heading": {
    "en": "Graduate research assistants",
    "es": "Asistentes de investigación de posgrado"
  },
  "help.genai_disclosure": {
    "en": "Assistive AI disclosure",
    "es": "Declaración sobre el uso de IA de apoyo"
  },
  "help.genai_development": {
    "en": "Assistive AI tools, including OpenAI’s ChatGPT and Codex, helped with software development, interface refinement, and documentation for FORDISC 4.0. The human development team retains responsibility for the software’s scientific implementation, review, and release decisions.",
    "es": "Las herramientas de IA de apoyo, incluidas ChatGPT y Codex de OpenAI, ayudaron con el desarrollo del software, el perfeccionamiento de la interfaz y la documentación de FORDISC 4.0. El equipo humano de desarrollo conserva la responsabilidad de la implementación científica del software, su revisión y las decisiones sobre sus versiones."
  },
  "help.genai_analysis": {
    "en": "Analytical results are calculated by FORDISC’s statistical engine using the selected reference data and analysis settings. Generative AI does not perform case analyses or generate case-specific interpretations. Practitioners remain responsible for evaluating results, recognizing methodological limitations, and applying appropriate professional judgment.",
    "es": "Los resultados analíticos se calculan mediante el motor estadístico de FORDISC utilizando los datos de referencia y las opciones de análisis seleccionados. La IA generativa no realiza análisis de casos ni genera interpretaciones específicas de cada caso. Los profesionales conservan la responsabilidad de evaluar los resultados, reconocer las limitaciones metodológicas y aplicar un criterio profesional adecuado."
  },
  "legal.information": {
    "en": "Legal information",
    "es": "Información legal"
  },
  "legal.terms": {
    "en": "Terms and Conditions",
    "es": "Términos y condiciones"
  },
  "legal.privacy": {
    "en": "Privacy Notice",
    "es": "Aviso de privacidad"
  },
  "legal.new_tab": {
    "en": "Opens in a new tab",
    "es": "Se abre en una pestaña nueva"
  },
  "legal.new_tab_description": {
    "en": "(opens in a new tab)",
    "es": "(se abre en una pestaña nueva)"
  },
  "app.case_id": {
    "en": "Case ID",
    "es": "ID del caso"
  },
  "app.optional": {
    "en": "Optional",
    "es": "Opcional"
  },
  "app.new_case": {
    "en": "New case",
    "es": "Caso Nuevo"
  },
  "app.save_current_case": {
    "en": "Save current case",
    "es": "Guardar caso actual"
  },
  "app.open_saved_case": {
    "en": "Open saved case",
    "es": "Abrir caso guardado"
  },
  "app.open_fd3_case": {
    "en": "Open FD3 Case",
    "es": "Abrir caso FD3"
  },
  "app.open_module_test_case": {
    "en": "Open Demo Case",
    "es": "Abrir caso de demostración"
  },
  "app.processing": {
    "en": "Processing…",
    "es": "En proceso"
  },
  "app.run_analysis": {
    "en": "Run Analysis",
    "es": "Ejecutar análisis"
  },
  "app.modules": {
    "en": "Modules",
    "es": "Módulos"
  },
  "app.workflow_screens": {
    "en": "Workflow screens",
    "es": "Pantallas del flujo de trabajo"
  },
  "app.workflow": {
    "en": "Workflow",
    "es": "Flujo de trabajo"
  },
  "app.loading": {
    "en": "Loading…",
    "es": "Cargando…"
  },
  "nav.start_case_setup": {
    "en": "Start / Case Setup",
    "es": "Inicio / Configuración del caso"
  },
  "nav.measurement_entry": {
    "en": "Measurement Entry",
    "es": "Ingreso de medidas"
  },
  "nav.reference_group_world_map": {
    "en": "Howells Reference Group Map",
    "es": "Mapa de grupos de referencia de Howells"
  },
  "nav.results": {
    "en": "Results",
    "es": "Resultados"
  },
  "nav.extended_results": {
    "en": "Extended Results",
    "es": "Resultados ampliados"
  },
  "nav.graphs": {
    "en": "Graphs",
    "es": "Gráficos"
  },
  "nav.export_report": {
    "en": "Export / Report",
    "es": "Exportar / Informe"
  },
  "nav.analysis_options": {
    "en": "Analysis Options",
    "es": "Opciones de análisis"
  },
  "nav.import_data": {
    "en": "Import Data",
    "es": "Importar datos"
  },
  "nav.import_dataset": {
    "en": "Import Dataset",
    "es": "Importar conjunto de datos"
  },
  "nav.help": {
    "en": "Help",
    "es": "Ayuda"
  },
  "release.version": {
    "en": "Version",
    "es": "Versión"
  },
  "release.notes": {
    "en": "Release notes",
    "es": "Notas de la versión"
  },
  "nav.notes_run_log": {
    "en": "Notes / Run Log",
    "es": "Notas / Registro de ejecución"
  },
  "common.file": {
    "en": "File",
    "es": "Archivo"
  },
  "common.module": {
    "en": "Module",
    "es": "Módulo"
  },
  "common.measurements": {
    "en": "Measurements",
    "es": "Medidas"
  },
  "common.groups": {
    "en": "Groups",
    "es": "Grupos"
  },
  "common.group": {
    "en": "Group",
    "es": "Grupo"
  },
  "common.case": {
    "en": "Case",
    "es": "Caso"
  },
  "common.rows": {
    "en": "Rows",
    "es": "Filas"
  },
  "common.variable": {
    "en": "Variable",
    "es": "Variable"
  },
  "common.number": {
    "en": "Number",
    "es": "Número"
  },
  "common.total": {
    "en": "Total",
    "es": "Total"
  },
  "common.correct": {
    "en": "Correct",
    "es": "Correcto"
  },
  "common.from": {
    "en": "from",
    "es": "de"
  },
  "common.into": {
    "en": "into",
    "es": "en"
  },
  "common.from_capital": {
    "en": "From",
    "es": "De"
  },
  "common.classified": {
    "en": "Classified",
    "es": "Clasificado"
  },
  "common.probabilities": {
    "en": "Probabilities",
    "es": "Probabilidades"
  },
  "start.title": {
    "en": "FORDISC 4.0",
    "es": "FORDISC 4.0"
  },
  "start.description": {
    "en": "FORDISC is an interactive analytical program for estimating population affinity, sex, and stature using flexible combinations of standard cranial and postcranial variables.",
    "es": "FORDISC es un programa analítico interactivo para estimar afinidad poblacional, sexo y estatura mediante combinaciones flexibles de variables craneales y poscraneales estándar."
  },
  "start.click": {
    "en": "Click anywhere to begin",
    "es": "Haga clic en cualquier lugar para comenzar"
  },
  "start.university": {
    "en": "University of Tennessee",
    "es": "Universidad de Tennessee"
  },
  "start.begin": {
    "en": "Begin FORDISC",
    "es": "Comenzar FORDISC"
  },
  "notes.case_notes": {
    "en": "Case Notes",
    "es": "Notas del caso"
  },
  "notes.description": {
    "en": "Case Notes and the Run Log are saved in FORDISC case files. Export buttons below create standalone TXT or PDF files for bench documentation.",
    "es": "Las notas del caso y el registro de ejecución se guardan en archivos de caso de FORDISC. Los botones de exportación crean archivos TXT o PDF independientes para documentación de trabajo."
  },
  "notes.placeholder": {
    "en": "Enter case notes, review observations, or FORDISC 3/FORDISC 4.0 comparison notes…",
    "es": "Ingrese notas del caso, observaciones de revisión o notas de comparación de FORDISC 3/FORDISC 4.0."
  },
  "notes.export_txt": {
    "en": "Export notes TXT",
    "es": "Exportar notas TXT"
  },
  "notes.run_log": {
    "en": "Run Log",
    "es": "Registro de ejecución"
  },
  "notes.run_log_description": {
    "en": "Each completed analysis is appended with a full copy of the Results page and saved with the FORDISC case file.",
    "es": "Cada análisis completado se agrega con una copia completa de la página Resultados y se guarda con el archivo de caso de FORDISC."
  },
  "notes.export_pdf": {
    "en": "Export Run Log as PDF",
    "es": "Exportar registro de ejecución como PDF"
  },
  "notes.clear_run_log": {
    "en": "Clear run log",
    "es": "Borrar registro de ejecución"
  },
  "legacy.title": {
    "en": "Legacy FD3 case",
    "es": "Caso heredado de FD3"
  },
  "legacy.summary": {
    "en": "Open FD3 Case Summary",
    "es": "Resumen de caso FD3 abierto"
  },
  "legacy.open_case": {
    "en": "Open Case",
    "es": "Abrir caso"
  },
  "legacy.cancel": {
    "en": "Cancel",
    "es": "Cancelar"
  },
  "legacy.suggested_module": {
    "en": "Suggested module",
    "es": "Módulo sugerido"
  },
  "legacy.selected_groups": {
    "en": "Selected groups",
    "es": "Grupos seleccionados"
  },
  "legacy.review": {
    "en": "Review before opening",
    "es": "Revisar antes de abrir"
  },
  "legacy.groups_restored": {
    "en": "Groups restored",
    "es": "Grupos restaurados"
  },
  "legacy.measurements_restored": {
    "en": "Measurements restored",
    "es": "Medidas restauradas"
  },
  "legacy.values_entered": {
    "en": "Values entered",
    "es": "Valores ingresados"
  },
  "legacy.variables_selected": {
    "en": "Variables selected",
    "es": "Variables seleccionadas"
  },
  "legacy.groups_selected": {
    "en": "Groups selected",
    "es": "Grupos seleccionados"
  },
  "legacy.input_checks": {
    "en": "Input checks",
    "es": "Comprobaciones de entrada"
  },
  "measurement.use_all": {
    "en": "Use all",
    "es": "Usar todas"
  },
  "measurement.use_none": {
    "en": "Use none",
    "es": "No usar ninguno"
  },
  "measurement.clear_data": {
    "en": "Clear data",
    "es": "Borrar datos"
  },
  "measurement.check_error": {
    "en": "Check for measurement error:",
    "es": "Verificar error de medición:"
  },
  "measurement.calculated": {
    "en": "calculated",
    "es": "calculada"
  },
  "groups.presets": {
    "en": "Comparison set presets",
    "es": "Preajustes del conjunto de comparación"
  },
  "options.kicker": {
    "en": "Analysis settings",
    "es": "Configuración del análisis"
  },
  "options.analysis_options": {
    "en": "Analysis Options",
    "es": "Opciones de análisis"
  },
  "options.language": {
    "en": "Language",
    "es": "Idioma"
  },
  "options.language_help": {
    "en": "Choose the interface language. Measurement codes, group codes, and statistical abbreviations stay unchanged.",
    "es": "Elija el idioma de la interfaz. Los códigos de medidas, códigos de grupos y abreviaturas estadísticas permanecen sin cambios."
  },
  "options.english": {
    "en": "English",
    "es": "English"
  },
  "options.spanish": {
    "en": "Español",
    "es": "Español"
  },
  "options.core_analysis": {
    "en": "Core analysis",
    "es": "Análisis principal"
  },
  "options.check_measurement_error": {
    "en": "Check for measurement error",
    "es": "Verificar error de medición"
  },
  "options.check_measurement_error_help": {
    "en": "Recommended. Reviews entered values against expected ranges before analysis.",
    "es": "Recomendado. Revisa los valores ingresados frente a los rangos esperados antes del análisis."
  },
  "options.status_on": {
    "en": "On",
    "es": "Activado"
  },
  "options.status_off": {
    "en": "Off",
    "es": "Desactivado"
  },
  "options.outlier_threshold": {
    "en": "Outlier threshold",
    "es": "Umbral de valores atípicos"
  },
  "options.nearest_neighbors": {
    "en": "Nearest neighbors",
    "es": "Vecinos más cercanos"
  },
  "options.large_counts": {
    "en": "Large counts make long tables.",
    "es": "Los conteos grandes producen tablas extensas."
  },
  "options.stature_options": {
    "en": "Stature options",
    "es": "Opciones de estatura"
  },
  "options.prediction_interval": {
    "en": "Prediction interval",
    "es": "Intervalo de predicción"
  },
  "options.maximum_terms": {
    "en": "Maximum measurements per equation",
    "es": "Máximo de medidas por ecuación"
  },
  "options.displayed_rows": {
    "en": "Equations shown",
    "es": "Ecuaciones mostradas"
  },
  "options.birth_year_min": {
    "en": "Minimum birth year",
    "es": "Año mínimo de nacimiento"
  },
  "options.include_missing_birth_year": {
    "en": "Include reference cases with missing birth year",
    "es": "Incluir casos de referencia sin año de nacimiento"
  },
  "options.exclude_ids": {
    "en": "Exclude IDs",
    "es": "Excluir ID"
  },
  "options.clear_all": {
    "en": "Clear All",
    "es": "Borrar todo"
  },
  "options.enter_one_id": {
    "en": "Enter one ID per line",
    "es": "Ingrese un ID por línea"
  },
  "options.extended_results_display": {
    "en": "Extended Results display",
    "es": "Visualización de resultados ampliados"
  },
  "options.group_means": {
    "en": "Group means and standard deviations",
    "es": "Medias grupales y desviaciones estándar"
  },
  "options.vcvm": {
    "en": "Variance/correlation matrices",
    "es": "Matrices de varianza/correlación"
  },
  "options.canonical_results": {
    "en": "Canonical results",
    "es": "Resultados canónicos"
  },
  "options.classification_stats": {
    "en": "Classification statistics",
    "es": "Estadísticas de clasificación"
  },
  "options.mahalanobis_matrices": {
    "en": "Mahalanobis matrices",
    "es": "Matrices de Mahalanobis"
  },
  "options.reference_classifications": {
    "en": "Reference classifications",
    "es": "Clasificaciones de referencia"
  },
  "options.all_stature_equations": {
    "en": "All stature equations",
    "es": "Todas las ecuaciones de estatura"
  },
  "options.additional": {
    "en": "Additional analysis options",
    "es": "Opciones adicionales de análisis"
  },
  "options.transformations": {
    "en": "Transformations",
    "es": "Transformaciones"
  },
  "options.none": {
    "en": "None",
    "es": "Ninguna"
  },
  "options.log": {
    "en": "Log",
    "es": "Log"
  },
  "options.shape": {
    "en": "Shape",
    "es": "Forma"
  },
  "options.shape_method_help": {
    "en": "Shape divides each measurement by the geometric mean for that record, then multiplies by 100. Measurements must be positive.",
    "es": "La transformación de forma divide cada medición por la media geométrica del registro y multiplica el resultado por 100. Las mediciones deben ser positivas."
  },
  "options.shape_stepwise_help": {
    "en": "Shape uses a Stepwise minimum of two measurements. The final geometric mean uses the retained measurements.",
    "es": "La transformación de forma requiere un mínimo de dos mediciones en la selección paso a paso. La media geométrica final se calcula con las mediciones conservadas."
  },
  "options.shape_stepwise_max": {
    "en": "Set Stepwise Max to at least two variables for Shape.",
    "es": "Indique un máximo de al menos dos variables en la selección paso a paso para la transformación de forma."
  },
  "results.shape_details": {
    "en": "Shape transformation details",
    "es": "Detalles de la transformación de forma"
  },
  "results.shape_method": {
    "en": "Shape method",
    "es": "Método de transformación de forma"
  },
  "results.shape_ratio": {
    "en": "FD3 geometric-mean ratio",
    "es": "Cociente respecto a la media geométrica de FD3"
  },
  "results.shape_normalization": {
    "en": "Shape normalization variables",
    "es": "Variables de normalización de forma"
  },
  "results.shape_initial_normalization": {
    "en": "Initial Stepwise normalization variables",
    "es": "Variables de normalización inicial de la selección paso a paso"
  },
  "results.shape_case_geometric_mean": {
    "en": "Case geometric mean",
    "es": "Media geométrica del caso"
  },
  "results.shape_dimension": {
    "en": "Effective Shape dimension",
    "es": "Dimensión efectiva de forma"
  },
  "results.shape_formula": {
    "en": "value ÷ geometric mean for the same record",
    "es": "valor ÷ media geométrica del mismo registro"
  },
  "options.stepwise_selection": {
    "en": "Stepwise selection",
    "es": "Selección paso a paso"
  },
  "options.forward_wilks": {
    "en": "Forward Wilks' Λ",
    "es": "Avance por Wilks' Λ"
  },
  "options.forward_mean": {
    "en": "Forward Mean %",
    "es": "Avance por media %"
  },
  "options.forward_min": {
    "en": "Forward Minimum %",
    "es": "Avance por porcentaje mínimo"
  },
  "options.forward_kappa": {
    "en": "Forward Cohen's Kappa",
    "es": "Avance por kappa de Cohen"
  },
  "options.min": {
    "en": "Min",
    "es": "Mín"
  },
  "options.max": {
    "en": "Max",
    "es": "Máx"
  },
  "options.step": {
    "en": "Step",
    "es": "Paso"
  },
  "options.unweighted": {
    "en": "Unweighted",
    "es": "No ponderado"
  },
  "options.weighted": {
    "en": "Weighted",
    "es": "Ponderado"
  },
  "options.turbo": {
    "en": "Turbo",
    "es": "Turbo"
  },
  "options.sort_groups": {
    "en": "Sort groups",
    "es": "Ordenar grupos"
  },
  "options.distance": {
    "en": "Distance",
    "es": "Distancia"
  },
  "options.group_name": {
    "en": "Group name",
    "es": "Nombre del grupo"
  },
  "options.classify_case": {
    "en": "Classify Case",
    "es": "Clasificar caso"
  },
  "options.classify_case_helper": {
    "en": "Unchecked runs group classification only; selected blank measurements are allowed.",
    "es": "Si no se marca, solo se ejecuta la clasificación de grupos; se permiten medidas seleccionadas en blanco."
  },
  "options.classification_rate": {
    "en": "Classification Rate Estimation",
    "es": "Estimación de tasa de clasificación"
  },
  "options.loocv": {
    "en": "LOO (Jackknife; 1, N-1)",
    "es": "LOO (jackknife; 1, N-1)"
  },
  "options.resubstitution": {
    "en": "Resubstitution (N, N)",
    "es": "Resustitución (N, N)"
  },
  "options.classification_matrix": {
    "en": "Classification matrix",
    "es": "Matriz de clasificación"
  },
  "options.counts": {
    "en": "Counts",
    "es": "Conteos"
  },
  "options.percentages": {
    "en": "Percentages",
    "es": "Porcentajes"
  },
  "options.typicality_probabilities": {
    "en": "Typicality probabilities",
    "es": "Probabilidades de tipicidad"
  },
  "options.f_ratio": {
    "en": "Typ. F",
    "es": "Tip. F"
  },
  "options.chi_square": {
    "en": "Chi-square",
    "es": "Chi-cuadrado"
  },
  "options.ranked": {
    "en": "Ranked",
    "es": "Clasificada"
  },
  "options.classification_safeguard": {
    "en": "Classification safeguard",
    "es": "Salvaguarda de clasificación"
  },
  "options.classify_only_typf": {
    "en": "Classify only if Typ. F >",
    "es": "Clasificar solo si Typ. F >"
  },
  "options.threshold": {
    "en": "Threshold",
    "es": "Umbral"
  },
  "options.open_import_data": {
    "en": "Open Import Data",
    "es": "Abrir importación de datos"
  },
  "options.custom_reference_import": {
    "en": "Custom reference data import.",
    "es": "Importación de datos de referencia personalizados."
  },
  "import.custom_reference": {
    "en": "Custom reference data",
    "es": "Datos de referencia personalizados"
  },
  "import.choose": {
    "en": "Choose CSV / TXT / DBF / ADT",
    "es": "Elegir CSV / TXT / DBF / ADT"
  },
  "import.download_cranial": {
    "en": "Download cranial template",
    "es": "Descargar plantilla craneal"
  },
  "import.download_postcranial": {
    "en": "Download postcranial template",
    "es": "Descargar plantilla poscraneal"
  },
  "import.close": {
    "en": "Close Import Data",
    "es": "Cerrar importación de datos"
  },
  "import.clear": {
    "en": "Clear import",
    "es": "Borrar importación"
  },
  "import.columns": {
    "en": "Columns",
    "es": "Columnas"
  },
  "import.id_column": {
    "en": "ID column",
    "es": "Columna de ID"
  },
  "import.matched_measurements": {
    "en": "Matched measurements",
    "es": "Medidas coincidentes"
  },
  "import.ignored_columns": {
    "en": "Ignored columns",
    "es": "Columnas ignoradas"
  },
  "import.warnings": {
    "en": "Import warnings",
    "es": "Advertencias de importación"
  },
  "import.use_reference": {
    "en": "Use imported reference dataset for Run Analysis",
    "es": "Usar conjunto de datos de referencia importado para Ejecutar análisis"
  },
  "import.apply_first_row": {
    "en": "Apply first row as Case",
    "es": "Aplicar primera fila como caso"
  },
  "import.apply_first_row_help": {
    "en": "Copies matched measurement values from row 1 into the active case and selects those variables.",
    "es": "Copia los valores de medidas coincidentes de la fila 1 al caso activo y selecciona esas variables."
  },
  "import.preview": {
    "en": "Preview",
    "es": "Vista previa"
  },
  "import.ref_group_field": {
    "en": "Reference group field",
    "es": "Campo de grupo de referencia"
  },
  "import.ref_group_help": {
    "en": "Choose the field that defines the reference groups for custom-reference DFA. If Pop and Sex are present, FORDISC can derive sex-specific groups such as JF/JM.",
    "es": "Elija el campo que define los grupos de referencia para DFA con referencia personalizada. Si Pop y Sex están presentes, FORDISC puede derivar grupos específicos por sexo como JF/JM."
  },
  "import.readiness": {
    "en": "Custom reference data readiness",
    "es": "Preparación de datos de referencia personalizados"
  },
  "import.id_colon": {
    "en": "ID:",
    "es": "ID:"
  },
  "import.reference_group_field_colon": {
    "en": "Reference group field:",
    "es": "Campo de grupo de referencia:"
  },
  "import.measurements_colon": {
    "en": "Measurements:",
    "es": "Medidas:"
  },
  "import.rows_colon": {
    "en": "Rows:",
    "es": "Filas:"
  },
  "import.detected_groups": {
    "en": "Detected reference groups",
    "es": "Grupos de referencia detectados"
  },
  "import.detected_help": {
    "en": "These are the groups produced by the selected Reference group field before complete-case filtering. Missingness for selected measurements may reduce the usable groups during analysis.",
    "es": "Estos son los grupos producidos por el campo de grupo de referencia seleccionado antes del filtrado de casos completos. Los datos faltantes en las medidas seleccionadas pueden reducir los grupos utilizables durante el análisis."
  },
  "import.more": {
    "en": "more",
    "es": "más"
  },
  "import.missingness": {
    "en": "Measurement missingness impact",
    "es": "Impacto de datos faltantes en las medidas"
  },
  "import.missing_cells": {
    "en": "Missing cells",
    "es": "Celdas faltantes"
  },
  "import.usable_groups": {
    "en": "Usable groups if omitted",
    "es": "Grupos utilizables si se omite"
  },
  "import.groups_gained": {
    "en": "Groups gained",
    "es": "Grupos ganados"
  },
  "import.no_matches": {
    "en": "No active Fordisc measurement columns matched this file.",
    "es": "Ninguna columna activa de medidas Fordisc coincidió con este archivo."
  },
  "import.ignored_nonmatching": {
    "en": "Ignored nonmatching columns",
    "es": "Columnas no coincidentes ignoradas"
  },
  "import.matched_columns": {
    "en": "Matched measurement columns",
    "es": "Columnas de medidas coincidentes"
  },
  "results.add_outliers": {
    "en": "Add detected outliers",
    "es": "Agregar valores atípicos detectados"
  },
  "results.stale_title": {
    "en": "Results may be out of date",
    "es": "Los resultados podrían no estar actualizados"
  },
  "results.stale_body": {
    "en": "Measurements, selected variables, or reference groups changed after the last run. Run the analysis again before interpreting or exporting these results.",
    "es": "Las medidas, variables seleccionadas o grupos de referencia cambiaron después de la última ejecución. Ejecute el análisis nuevamente antes de interpretar o exportar estos resultados."
  },
  "results.classification_mode": {
    "en": "Classification mode",
    "es": "Modo de clasificación"
  },
  "results.group_only": {
    "en": "Group-only",
    "es": "Solo grupos"
  },
  "results.classify_case_off": {
    "en": "Classify Case is off",
    "es": "Clasificar caso está desactivado"
  },
  "results.predicted_group": {
    "en": "Predicted group",
    "es": "Grupo predicho"
  },
  "results.posterior": {
    "en": "Posterior probability",
    "es": "Probabilidad posterior"
  },
  "results.reference_source": {
    "en": "Reference source",
    "es": "Fuente de referencia"
  },
  "results.custom": {
    "en": "Custom",
    "es": "Personalizada"
  },
  "results.transformation": {
    "en": "Transformation",
    "es": "Transformación"
  },
  "results.dfa_transformed": {
    "en": "DFA values transformed before analysis",
    "es": "Valores DFA transformados antes del análisis"
  },
  "results.best_stature": {
    "en": "Best stature estimate",
    "es": "Mejor estimación de estatura"
  },
  "results.equation_value": {
    "en": "Equation value",
    "es": "Resultado de la ecuación"
  },
  "results.measurement_sum": {
    "en": "Measurement sum used by best equation",
    "es": "Suma de medidas usada por la mejor ecuación"
  },
  "results.equations_evaluated": {
    "en": "Equations evaluated",
    "es": "Ecuaciones evaluadas"
  },
  "results.no_results": {
    "en": "No results yet",
    "es": "Aún no hay resultados"
  },
  "results.check_off": {
    "en": "Check for measurement error is off.",
    "es": "La verificación de error de medición está desactivada."
  },
  "results.check_skip_future": {
    "en": "Measurement range checking will be skipped for this analysis.",
    "es": "La verificación de rangos de medidas se omitirá en este análisis."
  },
  "results.measurement_check_failed": {
    "en": "Measurement check requires review",
    "es": "La verificación de medidas requiere revisión"
  },
  "results.reference_outlier_detection": {
    "en": "Reference Outlier Detection",
    "es": "Detección de valores atípicos de referencia"
  },
  "results.analysis_checks": {
    "en": "Analysis Checks",
    "es": "Comprobaciones del análisis"
  },
  "results.current_case": {
    "en": "Current Case",
    "es": "Caso actual"
  },
  "results.measurement_checks": {
    "en": "Measurement Checks",
    "es": "Comprobaciones de medidas"
  },
  "results.check": {
    "en": "Check",
    "es": "Comprobación"
  },
  "results.coverage": {
    "en": "Reference sample coverage",
    "es": "Cobertura de la muestra de referencia"
  },
  "results.warnings": {
    "en": "Warnings and checks",
    "es": "Alertas y comprobaciones"
  },
  "results.reference_fit": {
    "en": "Reference fit",
    "es": "Ajuste de referencia"
  },
  "results.measurement_check_skipped": {
    "en": "Measurement check skipped",
    "es": "Verificación de medidas omitida"
  },
  "results.check_skipped_past": {
    "en": "Measurement range checking was skipped for this analysis.",
    "es": "La verificación de rangos de medidas se omitió en este análisis."
  },
  "results.measurements_removed": {
    "en": "Measurements removed",
    "es": "Medidas eliminadas"
  },
  "results.removed_reason": {
    "en": "Removed before DFA because each selected standard reference group needs more than eight complete rows for each measurement.",
    "es": "Eliminadas antes del DFA porque cada grupo estándar de referencia seleccionado necesita más de ocho filas completas para cada medida."
  },
  "results.reference_outliers": {
    "en": "Reference-sample outliers",
    "es": "Valores atípicos de la muestra de referencia"
  },
  "results.range_warnings": {
    "en": "Measurement range warnings",
    "es": "Avisos de límite de medición"
  },
  "results.input_errors": {
    "en": "Input errors",
    "es": "Errores de introducción de datos"
  },
  "results.analysis_did_not_run": {
    "en": "Analysis did not run",
    "es": "El análisis no se ejecutó"
  },
  "results.measurement_errors": {
    "en": "Measurement errors",
    "es": "Errores de medición"
  },
  "results.review_measurements": {
    "en": "Review Measurements",
    "es": "Revisar mediciones"
  },
  "results.group_selection_errors": {
    "en": "Group-selection errors",
    "es": "Errores de selección de grupos"
  },
  "results.review_groups": {
    "en": "Review Groups",
    "es": "Revisar grupos"
  },
  "results.multigroup": {
    "en": "Multigroup Classification",
    "es": "Clasificación multigrupal"
  },
  "results.reference_coverage": {
    "en": "Reference sample coverage",
    "es": "Cobertura de la muestra de referencia"
  },
  "results.df_weights": {
    "en": "DF Weights",
    "es": "Pesos DF"
  },
  "results.rel_grp_imp": {
    "en": "Rel Grp Imp %",
    "es": "Imp. rel. grupo %"
  },
  "results.rel_case_imp": {
    "en": "Rel Case Imp %",
    "es": "Imp. rel. caso %"
  },
  "results.posterior_short": {
    "en": "Posterior",
    "es": "Posterior"
  },
  "graph.download_svg": {
    "en": "Download SVG",
    "es": "Descargar SVG"
  },
  "graph.download_dfa_svg": {
    "en": "Download DFA SVG",
    "es": "Descargar SVG de DFA"
  },
  "graph.ternary": {
    "en": "Ternary Plot",
    "es": "Gráfico ternario"
  },
  "graph.canonical_3d": {
    "en": "3D Canonical Plot",
    "es": "Gráfico canónico 3D"
  },
  "graph.dendrogram": {
    "en": "Dendrogram of Group Relationships",
    "es": "Dendrograma de relaciones entre grupos"
  },
  "graph.fd4_dendrogram": {
    "en": "Dendrogram of Group Relationships",
    "es": "Dendrograma de relaciones entre grupos"
  },
  "graph.predicted_stature": {
    "en": "Predicted Stature Scatterplot",
    "es": "Diagrama de dispersión de estatura predicha"
  },
  "graph.no_equation": {
    "en": "No selected-equation graph data",
    "es": "No hay datos gráficos para la ecuación seleccionada"
  },
  "graph.no_stature": {
    "en": "No stature plot data",
    "es": "No hay datos para el gráfico de estatura"
  },
  "graph.run_stature": {
    "en": "Run stature estimates to populate the plot.",
    "es": "Ejecute las estimaciones de estatura para completar el gráfico."
  },
  "graph.estimated_stature": {
    "en": "Estimated stature (inches)",
    "es": "Estatura estimada (pulgadas)"
  },
  "graph.no_histogram": {
    "en": "No two-group histogram data",
    "es": "No hay datos para el histograma de dos grupos"
  },
  "graph.hist_requirement": {
    "en": "Two groups and DF scores are required for the two-group histogram.",
    "es": "Se requieren dos grupos y puntuaciones DF para el histograma de dos grupos."
  },
  "graph.no_points": {
    "en": "No graph points visible",
    "es": "No hay puntos visibles en el gráfico"
  },
  "graph.select_layer": {
    "en": "Select at least one group or graph layer in Graph controls.",
    "es": "Seleccione al menos un grupo o una capa gráfica en Controles del gráfico."
  },
  "graph.no_dendrogram": {
    "en": "No dendrogram data",
    "es": "No hay datos para el dendrograma"
  },
  "graph.three_groups": {
    "en": "At least three groups are required.",
    "es": "Se requieren al menos tres grupos."
  },
  "graph.ternary_unavailable": {
    "en": "Ternary plot unavailable",
    "es": "Gráfico ternario no disponible"
  },
  "graph.three_visible": {
    "en": "Select exactly three visible groups.",
    "es": "Seleccione exactamente tres grupos visibles."
  },
  "graph.no_3d": {
    "en": "No 3D graph data",
    "es": "No hay datos para el gráfico 3D"
  },
  "graph.3d_requirement": {
    "en": "LD1, LD2, and LD3 scores are required.",
    "es": "Se requieren puntuaciones LD1, LD2 y LD3."
  },
  "graph.3d_controls": {
    "en": "Left-drag rotates · wheel or right-drag zooms",
    "es": "Arrastre izquierdo para rotar · rueda o arrastre derecho para zoom"
  },
  "graph.reset": {
    "en": "Reset view",
    "es": "Restablecer vista"
  },
  "graph.controls": {
    "en": "Graph controls",
    "es": "Controles del gráfico"
  },
  "graph.bin_width": {
    "en": "Bin width",
    "es": "Ancho de intervalo"
  },
  "graph.x_axis": {
    "en": "X axis",
    "es": "Eje X"
  },
  "graph.y_axis": {
    "en": "Y axis",
    "es": "Eje Y"
  },
  "graph.show_reference": {
    "en": "Show reference points",
    "es": "Mostrar puntos de referencia"
  },
  "graph.show_centroids": {
    "en": "Show centroids",
    "es": "Mostrar centroides"
  },
  "graph.show_ellipses": {
    "en": "Show population ellipses",
    "es": "Mostrar elipses poblacionales"
  },
  "graph.visibility": {
    "en": "Group visibility",
    "es": "Visibilidad de grupos"
  },
  "graph.proportion": {
    "en": "Proportion",
    "es": "Proporción"
  },
  "graph.mahalanobis": {
    "en": "Mahalanobis Distance",
    "es": "La distancia de Mahalanobis"
  },
  "graph.equation": {
    "en": "Equation",
    "es": "Ecuación"
  },
  "graph.supplemental_stature": {
    "en": "Supplemental Stature Estimate Summary",
    "es": "Resumen suplementario de estimación de estatura"
  },
  "graph.canonical_scatterplot": {
    "en": "Canonical Scatterplot",
    "es": "Diagrama de dispersión canónico"
  },
  "graph.two_way_dfa": {
    "en": "Two-group discriminant function results",
    "es": "Resultados de la función discriminante de dos grupos"
  },
  "help.search": {
    "en": "Search help",
    "es": "Buscar ayuda"
  },
  "help.loading": {
    "en": "Loading help…",
    "es": "Cargando ayuda…"
  },
  "help.unavailable": {
    "en": "Help unavailable.",
    "es": "Ayuda no disponible."
  },
  "help.contents": {
    "en": "Contents",
    "es": "Contenido"
  },
  "help.no_sections": {
    "en": "No help sections match that search.",
    "es": "Ninguna sección de ayuda coincide con esa búsqueda."
  },
  "export.report": {
    "en": "Report",
    "es": "Informe"
  },
  "export.analyst_name": {
    "en": "Analyst name",
    "es": "Nombre del analista"
  },
  "export.analysis_report_html": {
    "en": "Download Case Report",
    "es": "Descargar informe del caso"
  },
  "export.export": {
    "en": "Export",
    "es": "Exportar"
  },
  "export.print_pdf": {
    "en": "Print / Save as PDF",
    "es": "Imprimir / guardar como PDF"
  },
  "export.top_stature_csv": {
    "en": "Top stature estimates CSV",
    "es": "CSV de mejores estimaciones de estatura"
  },
  "export.classification_matrix_csv": {
    "en": "Classification matrix CSV",
    "es": "CSV de matriz de clasificación"
  },
  "export.extended_results_package": {
    "en": "Export All Extended Results CSV Package",
    "es": "Exportar paquete CSV completo de Resultados ampliados"
  },
  "export.case_notes_txt": {
    "en": "Case notes TXT",
    "es": "Notas del caso TXT"
  },
  "export.run_log_pdf": {
    "en": "Export Run Log as PDF",
    "es": "Exportar registro de ejecución como PDF"
  },
  "export.case_report": {
    "en": "Case Report",
    "es": "Informe del caso"
  },
  "export.print_case_report_pdf": {
    "en": "Print / Save Case Report as PDF",
    "es": "Imprimir / guardar informe del caso como PDF"
  },
  "report.case_analysis_report": {
    "en": "Case analysis report",
    "es": "Informe de análisis del caso"
  },
  "report.case_analysis_title": {
    "en": "FORDISC 4.0 Case Analysis Report",
    "es": "Informe de análisis del caso FORDISC 4.0"
  },
  "report.case_analysis_summary": {
    "en": "Case Analysis Summary",
    "es": "Resumen del análisis del caso"
  },
  "report.detailed_analysis": {
    "en": "Detailed Analysis",
    "es": "Análisis detallado"
  },
  "report.case_analysis_graphs": {
    "en": "Case Analysis Graphs",
    "es": "Gráficos del análisis del caso"
  },
  "report.other_lane_graphs_note": {
    "en": "Graph snapshots for the other completed analytical lanes are shown here. Graphs for the current detailed analysis appear in Detailed Analysis.",
    "es": "Aquí se muestran las capturas de gráficos de los demás análisis completados. Los gráficos del análisis detallado actual aparecen en Análisis detallado."
  },
  "report.all_lane_graphs_note": {
    "en": "Graph snapshots are shown for each completed analytical lane retained in this case.",
    "es": "Se muestran capturas de gráficos para cada análisis completado conservado en este caso."
  },
  "report.dfa_graph_snapshot": {
    "en": "DFA Graph Snapshot",
    "es": "Captura del gráfico de DFA"
  },
  "report.ternary_plot_snapshot": {
    "en": "Ternary Plot Snapshot",
    "es": "Captura del gráfico ternario"
  },
  "report.dendrogram_snapshot": {
    "en": "Dendrogram Snapshot",
    "es": "Captura del dendrograma"
  },
  "report.canonical_3d_snapshot": {
    "en": "3D Canonical Plot Snapshot",
    "es": "Captura del gráfico canónico 3D"
  },
  "report.selected_stature_equation_snapshot": {
    "en": "Selected Stature Equation Snapshot",
    "es": "Captura de la ecuación de estatura seleccionada"
  },
  "report.stature_interval_snapshot": {
    "en": "Stature Estimate Interval Snapshot",
    "es": "Captura de los intervalos de estimación de estatura"
  },
  "report.fdb_cranial_dfa": {
    "en": "FDB Cranial DFA",
    "es": "DFA craneal FDB"
  },
  "report.howells_cranial_dfa": {
    "en": "Howells Cranial DFA",
    "es": "DFA craneal de Howells"
  },
  "report.international_crania_dfa": {
    "en": "International Crania DFA",
    "es": "DFA de cráneos internacionales"
  },
  "report.postcranial_dfa": {
    "en": "Postcranial DFA",
    "es": "DFA postcraneal"
  },
  "report.stature_estimation": {
    "en": "Stature Estimation",
    "es": "Estimación de estatura"
  },
  "report.run_log_entry": {
    "en": "Run Log entry",
    "es": "Entrada del registro de ejecución"
  },
  "report.completed": {
    "en": "Completed",
    "es": "Completado"
  },
  "report.measurements_used": {
    "en": "Measurements used",
    "es": "Medidas utilizadas"
  },
  "report.reference_groups": {
    "en": "Reference groups",
    "es": "Grupos de referencia"
  },
  "report.best_ranked_equation": {
    "en": "Best-ranked equation",
    "es": "Ecuación mejor clasificada"
  },
  "report.point_estimate": {
    "en": "Point estimate",
    "es": "Estimación puntual"
  },
  "report.display_units": {
    "en": "Display units",
    "es": "Unidades de visualización"
  },
  "report.equations_evaluated": {
    "en": "Equations evaluated",
    "es": "Ecuaciones evaluadas"
  },
  "report.reference_outliers_detected": {
    "en": "Reference outliers detected",
    "es": "Valores atípicos de referencia detectados"
  },
  "report.reference_ids_excluded": {
    "en": "Reference IDs excluded",
    "es": "ID de referencia excluidos"
  },
  "report.important_warning": {
    "en": "Important warning",
    "es": "Advertencia importante"
  },
  "report.case_summary_note": {
    "en": "This section contains the latest successful result for each completed analytical lane. Earlier and intermediate runs remain in the Run Log.",
    "es": "Esta sección contiene el resultado exitoso más reciente de cada línea analítica completada. Las ejecuciones anteriores e intermedias permanecen en el Registro de ejecución."
  },
  "report.export_summary_help": {
    "en": "The Case Report summarizes the latest completed FDB, Howells, International Crania, Postcranial DFA, and Stature results for this case. The Run Log remains the complete chronological record.",
    "es": "El Informe del caso resume los resultados completados más recientes de FDB, Howells, Cráneos Internacionales, DFA postcraneal y Estimación de estatura para este caso. El Registro de ejecución conserva el historial cronológico completo."
  },
  "report.stepwise_variable_selection": {
    "en": "Stepwise variable selection",
    "es": "Selección escalonada de variables"
  },
  "report.stepwise_retained_measurements": {
    "en": "Stepwise retained measurements",
    "es": "Medidas retenidas por selección escalonada"
  },
  "report.group_classification_only": {
    "en": "Group classification only",
    "es": "Solo clasificación de grupos"
  },
  "report.typ_chi_square": {
    "en": "Typ. χ²",
    "es": "Tip. χ²"
  },
  "report.typ_ranked": {
    "en": "Typ. R",
    "es": "Tip. R"
  },
  "report.stature_reference_source": {
    "en": "Stature reference source",
    "es": "Fuente de referencia de estatura"
  },
  "report.equation_r_squared": {
    "en": "Equation R²",
    "es": "R² de la ecuación"
  },
  "report.latest_lane_note_text": {
    "en": "Latest successful result for each completed analytical lane; earlier and intermediate runs remain in the Run Log.",
    "es": "Resultado exitoso más reciente de cada línea analítica completada; las ejecuciones anteriores e intermedias permanecen en el Registro de ejecución."
  },
  "report.no_completed_analyses": {
    "en": "No completed analyses are available for this case.",
    "es": "No hay análisis completados disponibles para este caso."
  },
  "report.case_id_label": {
    "en": "Case ID:",
    "es": "ID del caso:"
  },
  "report.analyst_label": {
    "en": "Analyst:",
    "es": "Analista:"
  },
  "report.generated_label": {
    "en": "Generated:",
    "es": "Generado:"
  },
  "report.generated_on": {
    "en": "Generated on",
    "es": "Generado el"
  },
  "report.completed_analysis": {
    "en": "completed analysis",
    "es": "análisis completado"
  },
  "report.completed_analyses": {
    "en": "completed analyses",
    "es": "análisis completados"
  },
  "report.timestamp_unavailable": {
    "en": "Timestamp unavailable",
    "es": "Marca de tiempo no disponible"
  },
  "report.current_result": {
    "en": "Current result",
    "es": "Resultado actual"
  },
  "report.case_report_stamp": {
    "en": "CASE REPORT",
    "es": "INFORME DEL CASO"
  },
  "export.full_json": {
    "en": "Full JSON",
    "es": "JSON completo"
  },
  "export.group_means_csv": {
    "en": "Group means CSV",
    "es": "CSV de medias grupales"
  },
  "export.group_sds_csv": {
    "en": "Group SDs CSV",
    "es": "CSV de DE grupales"
  },
  "export.canonical_structure_csv": {
    "en": "Canonical structure CSV",
    "es": "CSV de estructura canónica"
  },
  "export.group_canonical_scores_csv": {
    "en": "Group canonical scores CSV",
    "es": "CSV de puntuaciones canónicas grupales"
  },
  "export.reference_canonical_scores_csv": {
    "en": "Reference canonical scores CSV",
    "es": "CSV de puntuaciones canónicas de referencia"
  },
  "export.case_canonical_score_csv": {
    "en": "Case canonical score CSV",
    "es": "CSV de puntuación canónica del caso"
  },
  "export.reference_posteriors_csv": {
    "en": "Reference posterior probabilities CSV",
    "es": "CSV de probabilidades posteriores de referencia"
  },
  "export.case_posteriors_csv": {
    "en": "Case posterior probabilities CSV",
    "es": "CSV de probabilidades posteriores del caso"
  },
  "export.pairwise_d2_csv": {
    "en": "Pairwise D² CSV",
    "es": "CSV de D² por pares"
  },
  "export.pairwise_d2_sig_csv": {
    "en": "Pairwise D² significance CSV",
    "es": "CSV de significancia de D² por pares"
  },
  "export.outliers_csv": {
    "en": "Outliers CSV",
    "es": "CSV de valores atípicos"
  },
  "export.all_stature_csv": {
    "en": "All stature equations CSV",
    "es": "CSV de todas las ecuaciones de estatura"
  },
  "export.report_title": {
    "en": "FORDISC 4.0 Case Analysis Report",
    "es": "Informe de análisis del caso FORDISC 4.0"
  },
  "export.bench_notes": {
    "en": "Bench Notes",
    "es": "Notas de trabajo"
  },
  "export.no_reportable": {
    "en": "No reportable results are available.",
    "es": "No hay resultados reportables disponibles."
  },
  "export.top_stature": {
    "en": "Top Stature Estimates",
    "es": "Mejores estimaciones de estatura"
  },
  "export.graph_snapshots": {
    "en": "Graph Snapshots",
    "es": "Capturas de gráficos"
  },

  // v1.0.10 subscription-tier addendum. These new strings are provisional
  // Spanish pending the native-speaker review; the original 280 reviewed
  // translations above are unchanged.
  "tiers.module_test_case": {
    "en": "Demo Case",
    "es": "Caso de demostración"
  },
  "tiers.run_module_test_case": {
    "en": "Run Demo Case",
    "es": "Ejecutar caso de demostración"
  },
  "tiers.free_explanation": {
    "en": "Fordisc Demo runs a built-in Demo Case for the selected module. The measurements, variables, reference groups, and analysis settings are fixed.",
    "es": "La demostración de Fordisc ejecuta un caso de demostración integrado para el módulo seleccionado. Las medidas, las variables, los grupos de referencia y la configuración del análisis son fijos."
  },
  "tiers.available": {
    "en": "Available",
    "es": "Disponible"
  },
  "tiers.available_free": {
    "en": "Demo Case, Results, and Graphs",
    "es": "Caso de demostración, Resultados y Gráficos"
  },
  "tiers.not_available": {
    "en": "Not available",
    "es": "No disponible"
  },
  "tiers.not_available_free": {
    "en": "Measurement entry, saved cases, imports, options, and reports",
    "es": "Ingreso de medidas, casos guardados, importaciones, opciones e informes"
  },
  "tiers.analysis_setup": {
    "en": "Analysis Setup",
    "es": "Configuración del análisis"
  },
  "tiers.student_setup_intro": {
    "en": "Select the reference groups needed for this analysis. Student analyses use LOOCV, no Stepwise, no transformation, and measurement-error checking.",
    "es": "Seleccione los grupos de referencia necesarios para este análisis. Los análisis de Student utilizan LOOCV, sin Stepwise, sin transformación y con verificación de errores de medición."
  },
  "tiers.clear_groups": {
    "en": "Clear groups",
    "es": "Borrar grupos"
  },
  "tiers.reference_group_presets": {
    "en": "Reference group presets",
    "es": "Preselecciones de grupos de referencia"
  },
  "tiers.stature_settings": {
    "en": "Stature settings",
    "es": "Configuración de estatura"
  },
  "tiers.stature_units": {
    "en": "Stature units",
    "es": "Unidades de estatura"
  },
  "tiers.inches": {
    "en": "Inches",
    "es": "Pulgadas"
  },
  "tiers.centimeters": {
    "en": "Centimeters",
    "es": "Centímetros"
  },
  "tiers.stature_units_display_only": {
    "en": "Display only; the underlying stature calculations are unchanged.",
    "es": "Solo cambia la presentación; los cálculos de estatura subyacentes no cambian."
  },
  "tiers.reference_sample": {
    "en": "Reference sample",
    "es": "Muestra de referencia"
  },
  "tiers.stature_group": {
    "en": "Stature group",
    "es": "Grupo de estatura"
  },
  "tiers.top_classified_group": {
    "en": "Top classified group",
    "es": "Grupo con la clasificación principal"
  },
  "tiers.manually_selected_group": {
    "en": "Manually selected group",
    "es": "Grupo seleccionado manualmente"
  },
  "tiers.manual_stature_group": {
    "en": "Manual stature group",
    "es": "Grupo de estatura manual"
  },
  "tiers.sort_estimates_by": {
    "en": "Sort estimates by",
    "es": "Ordenar estimaciones por"
  },
  "tiers.r_square": {
    "en": "R-square",
    "es": "R-cuadrado"
  },
  "tiers.minimum_birth_year": {
    "en": "Minimum birth year",
    "es": "Año de nacimiento mínimo"
  },
  "tiers.maximum_birth_year": {
    "en": "Maximum birth year",
    "es": "Año de nacimiento máximo"
  },
  "tiers.no_maximum": {
    "en": "No maximum",
    "es": "Sin máximo"
  },
  "tiers.include_missing_birth_year": {
    "en": "Include records with missing birth year",
    "es": "Incluir registros sin año de nacimiento"
  },
  "tiers.analysis_setup_lower": {
    "en": "Analysis setup",
    "es": "Configuración del análisis"
  },
  "tiers.language": {
    "en": "Language",
    "es": "Idioma"
  },
  "tiers.sign_in": {
    "en": "Sign in",
    "es": "Iniciar sesión"
  },
  "tiers.no_account_required": {
    "en": "No account required",
    "es": "No se requiere cuenta"
  },
  "tiers.try_fordisc_free": {
    "en": "Try the Fordisc Demo",
    "es": "Probar la demostración de Fordisc"
  },
  "tiers.free_public_description": {
    "en": "Run the built-in Demo Case for FDB, Howells, or Postcranial and review the Results and Graphs screens before subscribing.",
    "es": "Ejecute el caso de demostración integrado de FDB, Howells o Postcraneal y revise las pantallas Resultados y Gráficos antes de suscribirse."
  },
  "tiers.free_no_sign_in": {
    "en": "No sign-in required · Built-in Demo Cases only",
    "es": "No se requiere iniciar sesión · Solo casos de demostración integrados"
  },
  "tiers.plans_and_subscriptions": {
    "en": "Plans and subscriptions",
    "es": "Planes y suscripciones"
  },
  "app.home_reset_label": {
    "en": "Clear the current analysis and return to the Fordisc home screen",
    "es": "Borrar el análisis actual y volver a la pantalla de inicio de Fordisc"
  },
  "app.home_reset_title": {
    "en": "Clear analysis and return home",
    "es": "Borrar el análisis y volver al inicio"
  },
  "tiers.create_free_account": {
    "en": "Create free account",
    "es": "Crear cuenta gratuita"
  },
  "tiers.view_plans": {
    "en": "View plans",
    "es": "Ver planes"
  },
  "tiers.choose_access": {
    "en": "Choose Fordisc access",
    "es": "Elija el acceso a Fordisc"
  },
  "tiers.current_access": {
    "en": "Current access",
    "es": "Acceso actual"
  },
  "tiers.personal_account": {
    "en": "Personal account",
    "es": "Cuenta personal"
  },
  "tiers.verified_institutional_email": {
    "en": "Verified institutional email",
    "es": "Correo electrónico institucional verificado"
  },
  "tiers.full_individual_access": {
    "en": "Full individual access",
    "es": "Acceso individual completo"
  },
  "tiers.named_seats_included": {
    "en": "named seats included",
    "es": "puestos nominales incluidos"
  },
  "tiers.subscribe_student": {
    "en": "Subscribe to Student",
    "es": "Suscribirse a Student"
  },
  "tiers.subscribe_pro": {
    "en": "Subscribe to Pro",
    "es": "Suscribirse a Pro"
  },
  "tiers.subscribe_institution": {
    "en": "Subscribe institution",
    "es": "Suscribir institución"
  },
  "tiers.active_institution": {
    "en": "Institution",
    "es": "Institución"
  },
  "tiers.back_to_app": {
    "en": "Back to FORDISC",
    "es": "Volver a FORDISC"
  },
  "tiers.refresh_access": {
    "en": "Refresh access",
    "es": "Actualizar acceso"
  },
  "tiers.refresh_after_checkout": {
    "en": "Refresh access after checkout or institution switch",
    "es": "Actualizar el acceso después del pago o de cambiar de institución"
  },
  "tiers.student_attestation": {
    "en": "I confirm that I am currently enrolled as a student and am using an institutional email assigned to me.",
    "es": "Confirmo que actualmente estoy inscrito como estudiante y que utilizo un correo electrónico institucional asignado a mí."
  },
  "tiers.student_email_required": {
    "en": "A verified .edu address or a separately approved institutional domain is required.",
    "es": "Se requiere una dirección .edu verificada o un dominio institucional aprobado por separado."
  },
  "tiers.subscription_support": {
    "en": "Subscription and eligibility support",
    "es": "Asistencia para suscripciones y elegibilidad"
  },
  "tiers.results_graph": {
    "en": "Results and Graphs",
    "es": "Resultados y Gráficos"
  },
  "tiers.no_measurement_entry": {
    "en": "No measurement entry",
    "es": "Sin ingreso de medidas"
  },
  "v111.reference_groups": {
    "en": "Reference Groups",
    "es": "Grupos de referencia"
  },
  "v111.expanded_selection": {
    "en": "Expanded selection",
    "es": "Selección ampliada"
  },
  "v111.expand_plot": {
    "en": "Expand plot",
    "es": "Ampliar gráfico"
  },
  "v111.exit_full_screen": {
    "en": "Exit full screen",
    "es": "Salir de pantalla completa"
  },
  "v111.canonical_variate_scores": {
    "en": "Canonical variate scores",
    "es": "Puntuaciones de variables canónicas"
  },
  "v111.fd3_axis_orientation": {
    "en": "FD3 axis orientation",
    "es": "Orientación de ejes FD3"
  },
  "v111.no_entered_measurements": {
    "en": "No entered measurements are available to select. Uncheck Classify Case to select blank variables for group-only analysis.",
    "es": "No hay medidas ingresadas disponibles para seleccionar. Desmarque Clasificar caso para seleccionar variables en blanco para el análisis solo de grupos."
  },
  "v111.free_description": {
    "en": "Explore FORDISC 4.0 using built-in Demo Cases. No measurement entry or case storage.",
    "es": "Explore FORDISC 4.0 mediante casos de demostración integrados. Sin ingreso de medidas ni almacenamiento de casos."
  },
  "v111.student_description": {
    "en": "FDB and Postcranial access for verified students, including measurement entry, results, and graphs.",
    "es": "Acceso a FDB y Postcranial para estudiantes verificados, incluido el ingreso de medidas, resultados y gráficos."
  },
  "v111.pro_description": {
    "en": "Full individual access to every FORDISC 4 module and tool.",
    "es": "Acceso individual completo a todos los módulos y herramientas de FORDISC 4."
  },
  // Built-in Case IDs are stable identifiers and intentionally remain unchanged
  // when the interface language changes.
  "v4010.fdb_demo_id": {
    "en": "FDB Demo",
    "es": "FDB Demo"
  },
  "v4010.howells_demo_id": {
    "en": "Howells Demo",
    "es": "Howells Demo"
  },
  "v4010.postcranial_demo_id": {
    "en": "Postcranial Demo",
    "es": "Postcranial Demo"
  },
  "v4010.try_demo_cases": {
    "en": "Try built-in Demo Cases without signing in. No measurement entry or case storage.",
    "es": "Pruebe los casos de demostración integrados sin iniciar sesión. Sin ingreso de medidas ni almacenamiento de casos."
  },
  "v4010.institution_plan_prefix": {
    "en": "Full access for institutions and laboratories.",
    "es": "Acceso completo para instituciones y laboratorios."
  },
  "v4010.student_email_missing": {
    "en": "The Student subscription is active, but the account does not yet have a verified email address.",
    "es": "La suscripción Student está activa, pero la cuenta todavía no tiene una dirección de correo electrónico verificada."
  },
  "v4010.student_email_ineligible": {
    "en": "The Student subscription is active, but a verified .edu address or a separately approved institutional domain is required.",
    "es": "La suscripción Student está activa, pero se requiere una dirección .edu verificada o un dominio institucional aprobado por separado."
  },
  "v4010.student_eligibility_title": {
    "en": "Student eligibility could not be confirmed",
    "es": "No se pudo confirmar la elegibilidad de Student"
  },
  "v4010.institutional_email_unavailable": {
    "en": "The institutional email could not be loaded.",
    "es": "No se pudo cargar el correo electrónico institucional."
  },
  "v4010.verification_code_prompt": {
    "en": "Enter the verification code sent to your institutional email.",
    "es": "Ingrese el código de verificación enviado a su correo electrónico institucional."
  },
  "v4010.eligibility_refresh_wait": {
    "en": "A verified institutional email is present and selected. FORDISC is waiting for access to refresh.",
    "es": "Hay un correo electrónico institucional verificado y seleccionado. FORDISC está esperando que se actualice el acceso."
  },
  "v4010.add_institutional_email": {
    "en": "Add an institutional email to this personal account. A verification code will be sent to that address; verifying it does not create or join an institutional account.",
    "es": "Agregue un correo electrónico institucional a esta cuenta personal. Se enviará un código de verificación a esa dirección; verificarla no crea una cuenta institucional ni se une a una."
  },
  "v4010.institution_admin_permissions": {
    "en": "Institution administrators can invite named members, change roles, remove members, and review membership.",
    "es": "Los administradores de la institución pueden invitar a miembros identificados, cambiar funciones, eliminar miembros y revisar la membresía."
  },
  "v4010.institution_member_permissions": {
    "en": "Institution members can review their membership. Only Institution administrators can invite or remove members.",
    "es": "Los miembros de la institución pueden revisar su membresía. Solo los administradores de la institución pueden invitar o eliminar miembros."
  },
  "v4010.fd3_comments_warning": {
    "en": "FD3 case data were restored. Legacy ADT/ADM memo comments are not always recoverable in FORDISC 4.0; export the case from FD3 or Advantage as CSV when comments must be preserved.",
    "es": "Se restauraron los datos del caso FD3. Los comentarios heredados de memorandos ADT/ADM no siempre se pueden recuperar en FORDISC 4.0; exporte el caso desde FD3 o Advantage como CSV cuando sea necesario conservar los comentarios."
  },
  "v4010.ignored_fd3_fields": {
    "en": "legacy FD3 field(s) are not used when opening a case in FORDISC 4.0 and will be ignored.",
    "es": "campo(s) heredado(s) de FD3 no se usan al abrir un caso en FORDISC 4.0 y se ignorarán."
  },
  "v4010.api_sign_in_required": {
    "en": "Sign-in is required for this FORDISC request.",
    "es": "Se requiere iniciar sesión para esta solicitud de FORDISC."
  },
  "v4010.session_invalid": {
    "en": "Your FORDISC session is invalid or expired. Please sign in again.",
    "es": "Su sesión de FORDISC no es válida o ha caducado. Vuelva a iniciar sesión."
  },
  "v4010.session_wrong_site": {
    "en": "Your FORDISC session is not valid for this site.",
    "es": "Su sesión de FORDISC no es válida para este sitio."
  },
  "v4010.session_unverified_site": {
    "en": "Your FORDISC session could not be verified for this site.",
    "es": "No se pudo verificar su sesión de FORDISC para este sitio."
  },
  "v4010.sign_in_required": {
    "en": "Sign-in is required.",
    "es": "Se requiere iniciar sesión."
  },
  "v4010.help_unavailable": {
    "en": "FORDISC Help is not available right now.",
    "es": "La Ayuda de FORDISC no está disponible en este momento."
  },
  "v4010.demo_metadata_denial": {
    "en": "Fordisc Demo does not provide measurement-entry metadata. Open a built-in Demo Case instead.",
    "es": "Fordisc Demo no proporciona metadatos para el ingreso de medidas. Abra un caso de demostración integrado."
  },
  "v4010.demo_analysis_denial": {
    "en": "Fordisc Demo can run only the built-in Demo Case.",
    "es": "Fordisc Demo solo puede ejecutar el caso de demostración integrado."
  },
  "v4010.demo_busy": {
    "en": "Fordisc Demo is currently processing several Demo Cases. Please try again shortly.",
    "es": "Fordisc Demo está procesando varios casos de demostración. Inténtelo de nuevo en breve."
  },
  "v4010.bridge_timeout": {
    "en": "The FORDISC analysis exceeded the server calculation limit. No result was saved. Try a smaller reference-group or measurement comparison, or contact FORDISC support if this workload should complete.",
    "es": "El análisis de FORDISC superó el límite de cálculo del servidor. No se guardó ningún resultado. Pruebe una comparación con menos grupos de referencia o medidas, o comuníquese con el soporte de FORDISC si esta carga de trabajo debería completarse."
  },
  "v4010.demo_unavailable": {
    "en": "The built-in Demo Case is unavailable. Please try again or contact support.",
    "es": "El caso de demostración integrado no está disponible. Inténtelo de nuevo o comuníquese con soporte."
  },
  "v4010.subscription_plans_aria": {
    "en": "FORDISC subscription plans",
    "es": "Planes de suscripción de FORDISC"
  },
  "v4010.institution_includes": {
    "en": "Includes:",
    "es": "Incluye:"
  },
  "v4010.institution_named_users": {
    "en": "named users; additional users may be added",
    "es": "usuarios identificados; se pueden agregar usuarios adicionales"
  },
  "v4010.price_tbd": {
    "en": "Contact subscription support for additional named-user pricing.",
    "es": "Comuníquese con el soporte de suscripciones para conocer el precio de usuarios adicionales."
  },
  "v4010.checking_fordisc_access": {
    "en": "Checking FORDISC access…",
    "es": "Comprobando el acceso a FORDISC…"
  },
  "v4010.fordisc_access_eyebrow": {
    "en": "FORDISC access",
    "es": "Acceso a FORDISC"
  },
  "v4010.fordisc_subscriptions": {
    "en": "FORDISC subscriptions",
    "es": "Suscripciones de FORDISC"
  },
  "v4010.fordisc_access_plans": {
    "en": "FORDISC access plans",
    "es": "Planes de acceso a FORDISC"
  },
  "v4010.pro_description": {
    "en": "Full individual access to all FORDISC 4.0 modules and tools.",
    "es": "Acceso individual completo a todos los módulos y herramientas de FORDISC 4.0."
  },
  "v4010.institution_creation": {
    "en": "Create the institutional account here. This step is shown only after a user explicitly chooses Institutional Licensing; Student and Pro accounts remain personal, and Fordisc Demo requires no account.",
    "es": "Cree aquí la cuenta institucional. Este paso se muestra solo después de que un usuario elige explícitamente Licencias institucionales; las cuentas Student y Pro siguen siendo personales, y Fordisc Demo no requiere una cuenta."
  },
  "v4010.fordisc_subscription": {
    "en": "FORDISC subscription",
    "es": "Suscripción de FORDISC"
  },
  "v4010.full_access": {
    "en": "Full FORDISC access",
    "es": "Acceso completo a FORDISC"
  },
  "v4010.fordisc_app": {
    "en": "FORDISC 4.0",
    "es": "FORDISC 4.0"
  },
  "v4010.open_fordisc": {
    "en": "Open FORDISC",
    "es": "Abrir FORDISC"
  },
  "v4010.access_loading": {
    "en": "Please wait while FORDISC verifies your access.",
    "es": "Espere mientras FORDISC verifica su acceso."
  },
  "v4010.access_unresolved": {
    "en": "FORDISC could not determine your access. Select Refresh access or contact subscription support.",
    "es": "FORDISC no pudo determinar su acceso. Seleccione Actualizar acceso o comuníquese con el soporte de suscripciones."
  },
  "v4010.subscription_attention_title": {
    "en": "Subscription information needs attention",
    "es": "La información de la suscripción requiere atención"
  },
  "v4010.subscription_attention": {
    "en": "Your subscription information needs administrative attention. Select Refresh access. If access is still unavailable, contact subscription support.",
    "es": "La información de su suscripción requiere atención administrativa. Seleccione Actualizar acceso. Si el acceso sigue sin estar disponible, comuníquese con el soporte de suscripciones."
  },
  "v4014.subscription_expired_badge": {
    "en": "Subscription Expired",
    "es": "Suscripción vencida"
  },
  "v4014.subscription_expired_on": {
    "en": "Your FORDISC subscription expired on",
    "es": "Su suscripción de FORDISC venció el"
  },
  "v4014.subscription_expired_no_date": {
    "en": "Your FORDISC subscription has expired.",
    "es": "Su suscripción de FORDISC ha vencido."
  },
  "v4014.subscription_expired_next_steps": {
    "en": "You may continue using Demo access or renew from the Plans page.",
    "es": "Puede continuar usando el acceso Demo o renovar desde la página Planes."
  },
  "v4010.student_eligibility_unconfirmed": {
    "en": "Your institutional email is verified, but Student eligibility could not be confirmed. Select Refresh access or contact subscription support.",
    "es": "Su correo electrónico institucional está verificado, pero no se pudo confirmar la elegibilidad de Student. Seleccione Actualizar acceso o comuníquese con el soporte de suscripciones."
  },
  "v4010.student_eligibility_generic": {
    "en": "Student eligibility could not be confirmed. Select Refresh access or contact subscription support.",
    "es": "No se pudo confirmar la elegibilidad de Student. Seleccione Actualizar acceso o comuníquese con el soporte de suscripciones."
  },
  "v4010.account_loading": {
    "en": "Your account is still loading. Please try again.",
    "es": "Su cuenta todavía se está cargando. Inténtelo de nuevo."
  },
  "v4010.demo_workspace": {
    "en": "Opening the read-only Demo Case workspace…",
    "es": "Abriendo el espacio de trabajo de solo lectura del caso de demostración…"
  },
  "v4010.sign_in_unavailable": {
    "en": "FORDISC sign-in is temporarily unavailable. Please try again later or contact support.",
    "es": "El inicio de sesión de FORDISC no está disponible temporalmente. Inténtelo más tarde o comuníquese con soporte."
  },
  "v4010.session_verification": {
    "en": "FORDISC cannot verify your session right now. Please try again.",
    "es": "FORDISC no puede verificar su sesión en este momento. Inténtelo de nuevo."
  },
  "v4010.internal_calculation_error": {
    "en": "FORDISC could not complete the analysis because of an internal calculation error. No result was saved. Please try again or contact support if the problem continues.",
    "es": "FORDISC no pudo completar el análisis debido a un error interno de cálculo. No se guardó ningún resultado. Inténtelo de nuevo o comuníquese con soporte si el problema continúa."
  },
  "v111.institution_description": {
    "en": "Full FORDISC access for a managed institutional account with named users.",
    "es": "Acceso completo a FORDISC para una cuenta institucional administrada con usuarios identificados."
  },

  "v4011.clear_groups": {
    "en": "Clear groups",
    "es": "Borrar grupos"
  },
  "v4011.clear_exclusions": {
    "en": "Clear exclusions",
    "es": "Borrar exclusiones"
  },
  "v4011.additional_analysis_options": {
    "en": "Additional analysis options",
    "es": "Opciones adicionales de análisis"
  },
  "v4011.r_squared": {
    "en": "R²",
    "es": "R²"
  },
  "v4011.maximum_birth_year": {
    "en": "Maximum birth year",
    "es": "Año máximo de nacimiento"
  },
  "v4011.howells_processing": {
    "en": "Large Howells comparisons may take longer than smaller analyses. Keep this window open while FORDISC processes the analysis.",
    "es": "Las comparaciones grandes de Howells pueden tardar más que los análisis pequeños. Mantenga esta ventana abierta mientras FORDISC procesa el análisis."
  },
  "v4011.stature_reference_unavailable": {
    "en": "Reference points are not available for the selected stature equation.",
    "es": "Los puntos de referencia no están disponibles para la ecuación de estatura seleccionada."
  },
  "v4011.demo_usage_limit": {
    "en": "The Fordisc Demo has reached its current usage limit. Wait briefly and try again.",
    "es": "Fordisc Demo alcanzó su límite de uso actual. Espere un momento e inténtelo de nuevo."
  },
  "v4011.account_activation": {
    "en": "After your purchase is verified, you will receive a FORDISC account-activation email. Follow the instructions in that email to activate your account and create your password. Account setup may take up to 24 hours.",
    "es": "Después de verificar su compra, recibirá un correo electrónico de activación de la cuenta FORDISC. Siga las instrucciones del mensaje para activar su cuenta y crear su contraseña. La configuración de la cuenta puede tardar hasta 24 horas."
  },
  "v4011.additional_user_pricing": {
    "en": "Contact subscription support for additional named-user pricing.",
    "es": "Comuníquese con el soporte de suscripciones para conocer el precio de usuarios adicionales."
  },
  "a11y.skip_main": {
    "en": "Skip to main content",
    "es": "Saltar al contenido principal"
  },
  "a11y.use_measurement": {
    "en": "Use in analysis",
    "es": "Usar en el análisis"
  },
  "a11y.reference_ids_exclude": {
    "en": "Reference IDs to exclude",
    "es": "ID de referencia para excluir"
  },
  "a11y.rotate_left": {
    "en": "Rotate left",
    "es": "Girar a la izquierda"
  },
  "a11y.rotate_right": {
    "en": "Rotate right",
    "es": "Girar a la derecha"
  },
  "a11y.rotate_up": {
    "en": "Rotate up",
    "es": "Girar hacia arriba"
  },
  "a11y.rotate_down": {
    "en": "Rotate down",
    "es": "Girar hacia abajo"
  },
  "a11y.zoom_in": {
    "en": "Zoom in",
    "es": "Acercar"
  },
  "a11y.zoom_out": {
    "en": "Zoom out",
    "es": "Alejar"
  },
  "a11y.reset_view": {
    "en": "Reset view",
    "es": "Restablecer vista"
  },
  "a11y.three_d_controls": {
    "en": "3D plot view controls",
    "es": "Controles de vista del gráfico 3D"
  },
  "a11y.three_d_instructions": {
    "en": "Drag or use the view controls to rotate and zoom.",
    "es": "Arrastre o use los controles de vista para girar y acercar o alejar."
  },
  "a11y.graph_two_group": {
    "en": "Two-group discriminant function histogram",
    "es": "Histograma de la función discriminante de dos grupos"
  },
  "a11y.graph_canonical": {
    "en": "Canonical scatterplot",
    "es": "Gráfico de dispersión canónico"
  },
  "a11y.graph_dendrogram": {
    "en": "Dendrogram of group relationships",
    "es": "Dendrograma de relaciones entre grupos"
  },
  "a11y.graph_ternary": {
    "en": "Ternary posterior probability plot",
    "es": "Gráfico ternario de probabilidades posteriores"
  },
  "a11y.graph_3d": {
    "en": "3D canonical scatterplot",
    "es": "Gráfico de dispersión canónico 3D"
  },
  "a11y.graph_stature_selected": {
    "en": "Selected equation stature graph",
    "es": "Gráfico de estatura de la ecuación seleccionada"
  },
  "a11y.graph_stature_intervals": {
    "en": "Stature interval plot",
    "es": "Gráfico de intervalos de estatura"
  },
  "a11y.graph_stature_prediction_intervals": {
    "en": "Stature estimate prediction intervals",
    "es": "Intervalos de predicción de las estimaciones de estatura"
  },
  "a11y.graph_stature_fd3": {
    "en": "Fordisc-style selected-equation stature graph",
    "es": "Gráfico de estatura de la ecuación seleccionada al estilo de FORDISC"
  },
  "a11y.graph_relationship": {
    "en": "Multigroup classification relationship chart",
    "es": "Gráfico de relaciones de clasificación multigrupo"
  },
  "a11y.expected_range": {
    "en": "Expected range",
    "es": "Rango esperado"
  },
  "a11y.reference_count": {
    "en": "reference count",
    "es": "cantidad de referencia"
  },
  "a11y.analysis_started": {
    "en": "Analysis processing has started.",
    "es": "El procesamiento del análisis ha comenzado."
  },
  "a11y.analysis_complete": {
    "en": "Analysis complete. Results are displayed.",
    "es": "Análisis completado. Se muestran los resultados."
  },
  "a11y.analysis_failed": {
    "en": "Analysis did not run. Review the error on the Results screen.",
    "es": "El análisis no se ejecutó. Revise el error en la pantalla Resultados."
  },
  "a11y.stature_started": {
    "en": "Stature estimation has started.",
    "es": "La estimación de estatura ha comenzado."
  },
  "a11y.stature_complete": {
    "en": "Stature estimation complete. Results are displayed.",
    "es": "Estimación de estatura completada. Se muestran los resultados."
  },
  "a11y.stature_failed": {
    "en": "Stature estimation did not run. Review the error on the Results screen.",
    "es": "La estimación de estatura no se ejecutó. Revise el error en la pantalla Resultados."
  },
  "a11y.demo_started": {
    "en": "Demo Case analysis has started.",
    "es": "El análisis del caso de demostración ha comenzado."
  },
  "a11y.demo_complete": {
    "en": "Demo Case analysis complete. Results are displayed.",
    "es": "Análisis del caso de demostración completado. Se muestran los resultados."
  },
  "a11y.demo_failed": {
    "en": "Demo Case analysis did not run. Review the error on the Results screen.",
    "es": "El análisis del caso de demostración no se ejecutó. Revise el error en la pantalla Resultados."
  },
  "a11y.download_case_report_help": {
    "en": "Download Case Report opens a print-ready view. Choose Save as PDF in the browser print dialog.",
    "es": "Descargar informe del caso abre una vista lista para imprimir. Elija Guardar como PDF en el cuadro de diálogo de impresión del navegador."
  },
  "v4013.viewing_mode": {
    "en": "Viewing mode",
    "es": "Modo de visualización"
  },
  "v4013.standard": {
    "en": "Standard",
    "es": "Estándar"
  },
  "v4013.high_contrast": {
    "en": "Midnight",
    "es": "Midnight"
  },
  "v4013.color_vision": {
    "en": "Spectrum",
    "es": "Spectrum"
  },
  "view_mode.low_vision": {
    "en": "Charcoal",
    "es": "Charcoal"
  },
  "view_mode.low_vision_help": {
    "en": "Charcoal background with high-contrast text and visible focus outlines.",
    "es": "Fondo gris carbón con texto de alto contraste e indicadores de foco visibles."
  },
  "v4013.standard_help": {
    "en": "Current light interface and Apricot-based graph colors.",
    "es": "Interfaz clara actual y colores gráficos basados en Apricot."
  },
  "v4013.contrast_help": {
    "en": "Navy interface with soft-white text and subdued borders.",
    "es": "Interfaz azul marino con texto blanco suave y bordes discretos."
  },
  "v4013.cvd_help": {
    "en": "Graph colors, marker shapes, line styles, and patterns help distinguish groups.",
    "es": "Los colores, las formas de marcador, los estilos de línea y los patrones de los gráficos ayudan a distinguir los grupos."
  },
  "v4013.dfa_results": {
    "en": "Discriminant Function Results",
    "es": "Resultados de la función discriminante"
  },
  "v4013.cva_results": {
    "en": "Canonical Variate Analysis Results",
    "es": "Resultados del análisis de variables canónicas"
  },
  "v4013.dfa_option": {
    "en": "Discriminant function results",
    "es": "Resultados de la función discriminante"
  },
  "v4013.cva_option": {
    "en": "Canonical variate results",
    "es": "Resultados de variables canónicas"
  },
  "v4013.dfa_cva_option": {
    "en": "DFA / CVA results",
    "es": "Resultados DFA / CVA"
  },
  "v4013.case_df": {
    "en": "Case Discriminant Function Score",
    "es": "Puntuación de la función discriminante del caso"
  },
  "v4013.case_cv": {
    "en": "Case Canonical Variate Scores",
    "es": "Puntuaciones de variables canónicas del caso"
  },
  "v4013.group_df": {
    "en": "Group Mean Discriminant Function Scores",
    "es": "Puntuaciones medias de la función discriminante por grupo"
  },
  "v4013.group_cv": {
    "en": "Group Mean Canonical Variate Scores",
    "es": "Puntuaciones medias de variables canónicas por grupo"
  },
  "v4013.df_structure": {
    "en": "Discriminant Structure Coefficients",
    "es": "Coeficientes de estructura discriminante"
  },
  "v4013.cv_structure": {
    "en": "Canonical Structure Coefficients",
    "es": "Coeficientes de estructura canónica"
  },
  "v4013.model_cv": {
    "en": "Model Canonical Summary",
    "es": "Resumen canónico del modelo"
  },
  "v4013.canonical_plot": {
    "en": "Canonical Variate Plot",
    "es": "Gráfico de variables canónicas"
  },
  "v4013.postcranial_cva": {
    "en": "Postcranial CVA",
    "es": "CVA poscraneal"
  },
  "v4013.postcranial_classification": {
    "en": "Postcranial Classification Analysis",
    "es": "Análisis de clasificación poscraneal"
  },
  "v4013.classification_group": {
    "en": "Current top Postcranial classification group",
    "es": "Grupo superior de clasificación poscraneal actual"
  },
  "v4013.case_report_lanes": {
    "en": "The Case Report summarizes the latest completed FDB, Howells, International Crania, Postcranial classification, and Stature results for this case. The Run Log remains the complete chronological record.",
    "es": "El Informe del caso resume los resultados más recientes de FDB, Howells, Cráneos internacionales, clasificación poscraneal y estatura para este caso. El registro de ejecuciones conserva el historial cronológico completo."
  }

};

const SPANISH_BY_ENGLISH = new Map<string, string>(
  Object.values(TRANSLATIONS_BY_KEY).map((entry) => [entry.en, entry.es])
);

const PARTIAL_TRANSLATIONS = Array.from(SPANISH_BY_ENGLISH.entries())
  .filter(([english, spanish]) => (
    english !== spanish &&
    english.trim().length >= 7 &&
    (/\s/.test(english.trim()) || /[:/—–…()%]/.test(english.trim()))
  ))
  .sort((left, right) => right[0].length - left[0].length);

const SKIP_TRANSLATION_SELECTOR = 'script, style, textarea, code, pre, [data-i18n-skip="true"]';
const TRANSLATABLE_ATTRIBUTES = ['placeholder', 'title', 'aria-label', 'alt'] as const;

type TextTranslationState = {
  original: string;
  translated: string;
};

type AttributeTranslationState = Record<string, TextTranslationState>;

const textStates = new WeakMap<Text, TextTranslationState>();
const attributeStates = new WeakMap<Element, AttributeTranslationState>();
let activeLanguage: InterfaceLanguage = 'en';
let observer: MutationObserver | null = null;
let translationPassQueued = false;

function preserveOuterWhitespace(original: string, replacement: string) {
  const leading = original.match(/^\s*/)?.[0] ?? '';
  const trailing = original.match(/\s*$/)?.[0] ?? '';
  return `${leading}${replacement}${trailing}`;
}

export function translateKey(key: string, language: InterfaceLanguage) {
  const record = TRANSLATIONS_BY_KEY[key];
  if (!record) return key;
  return language === 'es' ? record.es : record.en;
}

export function translateText(text: string, language: InterfaceLanguage) {
  if (language !== 'es' || !text) return text;

  const trimmed = text.trim();
  const exact = SPANISH_BY_ENGLISH.get(trimmed);
  if (exact !== undefined) return preserveOuterWhitespace(text, exact);

  let translated = text;
  for (const [english, spanish] of PARTIAL_TRANSLATIONS) {
    if (translated.includes(english)) translated = translated.split(english).join(spanish);
  }
  return translated;
}

function shouldSkipNode(node: Node) {
  const element = node.nodeType === Node.ELEMENT_NODE
    ? node as Element
    : node.parentElement;
  return Boolean(element?.closest(SKIP_TRANSLATION_SELECTOR));
}

function translateTextNode(node: Text, language: InterfaceLanguage) {
  if (shouldSkipNode(node)) return;
  const current = node.nodeValue ?? '';
  const prior = textStates.get(node);

  if (language === 'en') {
    // Restore only text that the observer itself translated. If React has
    // already rendered fresh English, preserve that current value instead of
    // overwriting it with a stale cached string from the prior language pass.
    if (prior && current === prior.translated && current !== prior.original) {
      node.nodeValue = prior.original;
    }
    if (prior) textStates.delete(node);
    return;
  }

  const original = prior && current === prior.translated ? prior.original : current;
  const translated = translateText(original, language);
  textStates.set(node, { original, translated });
  if (current !== translated) node.nodeValue = translated;
}

function translateElementAttributes(element: Element, language: InterfaceLanguage) {
  if (element.closest(SKIP_TRANSLATION_SELECTOR)) return;
  const prior = attributeStates.get(element) ?? {};

  for (const attribute of TRANSLATABLE_ATTRIBUTES) {
    const current = element.getAttribute(attribute);
    const state = prior[attribute];

    if (language === 'en') {
      // As with text nodes, restore only attributes still holding the value
      // written by the observer. Do not replace newly rendered English with a
      // stale cached translation.
      if (state && current === state.translated && current !== state.original) {
        element.setAttribute(attribute, state.original);
      }
      if (state) delete prior[attribute];
      continue;
    }

    if (current === null) continue;
    const original = state && current === state.translated ? state.original : current;
    const translated = translateText(original, language);
    prior[attribute] = { original, translated };
    if (current !== translated) element.setAttribute(attribute, translated);
  }

  if (Object.keys(prior).length) attributeStates.set(element, prior);
  else attributeStates.delete(element);
}

function translateSubtree(root: ParentNode, language: InterfaceLanguage) {
  if (typeof document === 'undefined') return;

  if (root instanceof Element) translateElementAttributes(root, language);

  const walker = document.createTreeWalker(
    root,
    NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT
  );

  let current = walker.nextNode();
  while (current) {
    if (current.nodeType === Node.TEXT_NODE) translateTextNode(current as Text, language);
    else translateElementAttributes(current as Element, language);
    current = walker.nextNode();
  }
}

function queueTranslationPass() {
  if (translationPassQueued || typeof document === 'undefined') return;
  translationPassQueued = true;
  const run = () => {
    translationPassQueued = false;
    if (document.body) translateSubtree(document.body, activeLanguage);
  };
  if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') window.requestAnimationFrame(run);
  else setTimeout(run, 0);
}

export function applyLanguageToDocument(language: InterfaceLanguage) {
  if (typeof document === 'undefined') return;
  activeLanguage = language;
  document.documentElement.lang = language === 'es' ? 'es' : 'en';

  if (document.body) translateSubtree(document.body, language);

  if (!observer && document.body && typeof MutationObserver !== 'undefined') {
    observer = new MutationObserver(() => queueTranslationPass());
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: [...TRANSLATABLE_ATTRIBUTES]
    });
  }
}

export function localizeHtmlDocument(html: string, language: InterfaceLanguage) {
  const languageCode = language === 'es' ? 'es' : 'en';
  const withPageLanguage = /<html\b[^>]*\blang=/i.test(html)
    ? html.replace(/<html\b([^>]*?)\blang=(['"])[^'"]*\2([^>]*)>/i, `<html$1lang="${languageCode}"$3>`)
    : html.replace(/<html\b/i, `<html lang="${languageCode}"`);
  if (language !== 'es') return withPageLanguage;

  const protectedBlocks: string[] = [];
  const protectedHtml = withPageLanguage.replace(/<(style|script)\b[\s\S]*?<\/\1>/gi, (block) => {
    const token = `__FD4_PROTECTED_BLOCK_${protectedBlocks.length}__`;
    protectedBlocks.push(block);
    return token;
  });

  const localizedText = protectedHtml.replace(/>([^<]+)</g, (_match, value: string) => `>${translateText(value, language)}<`);
  const localizedAttributes = localizedText.replace(/\b(aria-label|title|alt|placeholder)=(['"])(.*?)\2/gi, (_match, attribute: string, quote: string, value: string) => {
    return `${attribute}=${quote}${translateText(value, language)}${quote}`;
  });
  return protectedBlocks.reduce(
    (result, block, index) => result.replace(`__FD4_PROTECTED_BLOCK_${index}__`, block),
    localizedAttributes
  );
}
