/* ==========================================================================
   Ctrl+Me · Módulo Aprender (RF07–RF10)
   - Listado de guías con búsqueda por palabras y filtro por tema.
   - Vista de detalle en la misma página (no modal), con dirección propia
     (?guia=...) para que el botón Atrás del navegador sea coherente.
   - La consulta y el tema se conservan en la dirección (?q=...&tema=...).
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Datos: temas ---------- */
  var TEMAS = {
    todos: 'Todos',
    privacidad: 'Privacidad',
    cuentas: 'Cuentas',
    ia: 'Inteligencia artificial',
    suplantacion: 'Suplantación y contenido personal'
  };

  /* ---------- Datos: píldoras (RF08) ----------
     Todo el texto es educativo y general. Los ejemplos son ficticios
     y no describen menús concretos de ninguna plataforma. */
  var GUIAS = [
    {
      id: 'visibilidad',
      tema: 'privacidad',
      titulo: 'Controla quién ve tus publicaciones',
      descripcion: 'Revisa la audiencia de tus publicaciones y de tu perfil antes y después de compartir.',
      minutos: 3,
      // A07 (v3.0): resumen visual «De un vistazo» con lo esencial de los pasos
      vistazo: [['Antes de publicar', 'Comprueba quién podrá verlo.'], ['En tu perfil', 'Revisa qué partes son visibles.'], ['En lo antiguo', 'Cambia la audiencia de lo que más muestra de ti.']],
      introduccion: [
        'Muchas redes sociales permiten elegir quién puede ver cada publicación: cualquier persona, solo tus contactos o solo tú. A esa elección se le suele llamar audiencia.',
        'Si no la revisas, una foto pensada para tus amistades puede quedar al alcance de personas que no conoces. Además, una imagen puede mostrar más de lo que parece, como el nombre de tu calle o tu centro de estudios.'
      ],
      pasosTitulo: 'Qué puedes hacer',
      pasos: [
        'Antes de publicar, busca junto al botón de publicar quién podrá verlo y comprueba qué opción está marcada.',
        'Revisa qué partes de tu perfil son visibles: foto, biografía, lista de contactos, centro de estudios o lugar de trabajo.',
        'Repasa tus publicaciones antiguas y cambia la audiencia de las que muestran más información sobre ti.',
        'Fíjate en lo que aparece en tus fotos además de ti: matrículas, documentos, el portal de tu casa o carteles con nombres de calles.',
        'Si no encuentras una opción, consulta la ayuda oficial del servicio. Los menús cambian con el tiempo y pueden ser distintos en el móvil y en el ordenador.'
      ],
      ejemplo: {
        texto: [
          'Una persona quiere compartir las fotos de una excursión solo con sus amistades. Antes de pulsar «Publicar» comprueba la audiencia y la cambia de «Público» a «Amigos». También ve que al fondo se lee el nombre de su calle, así que recorta esa parte de la imagen.'
        ],
        imagen: 'assets/img/aprender-visibilidad.svg',
        ancho: 480,
        alto: 470,
        alt: 'Publicación ficticia con la audiencia en «Amigos»',
        pie: 'Ilustración del ejemplo. La marca 1 señala un cartel con el nombre de la calle que se ve en la foto. La marca 2 señala la pregunta «¿Quién puede verlo?» con tres opciones: «Público: cualquier persona», «Amigos: solo tus contactos», que aparece elegida, y «Solo yo».'
      },
      terminos: [
        ['Audiencia', 'Personas que pueden ver una publicación o un dato de tu perfil.'],
        ['Perfil público', 'Perfil cuyo contenido puede ver cualquier persona que lo visite, aunque no sea tu contacto.']
      ]
    },
    {
      id: 'cuentas',
      tema: 'cuentas',
      titulo: 'Protege tus cuentas',
      descripcion: 'Usa contraseñas distintas y activa la verificación en dos pasos en tus cuentas más importantes.',
      minutos: 4,
      // A07 (v3.0): resumen visual «De un vistazo» con lo esencial de los pasos
      vistazo: [['Contraseñas distintas', 'Una para cada cuenta, empezando por el correo.'], ['Segundo paso', 'Activa la verificación en dos pasos.'], ['Códigos', 'No los compartas con nadie.']],
      introduccion: [
        'Si usas la misma contraseña en varias cuentas y una de ellas se filtra, quien la consiga puede probarla en las demás. Una filtración ocurre cuando los datos de un servicio quedan expuestos sin permiso.',
        'Usar contraseñas diferentes y añadir un segundo paso al iniciar sesión reduce ese riesgo, aunque ninguna medida lo elimina por completo.'
      ],
      pasosTitulo: 'Qué puedes hacer',
      pasos: [
        'Empieza por las cuentas más importantes: el correo electrónico (sirve para recuperar las demás), la banca y las redes sociales.',
        'Usa una contraseña distinta para cada cuenta. Una frase larga con varias palabras suele ser más fácil de recordar que una combinación corta de símbolos.',
        'Si te cuesta recordarlas, valora usar un gestor de contraseñas: una aplicación que las guarda protegidas y te ayuda a crearlas.',
        'Activa la verificación en dos pasos cuando el servicio la ofrezca. Además de la contraseña, te pedirá una segunda prueba, como un código en el móvil.',
        'No compartas nunca los códigos de verificación que recibes, aunque te los pida alguien que dice ser del servicio.',
        'Revisa tus datos de recuperación (correo y teléfono alternativos) y mantenlos actualizados.'
      ],
      ejemplo: {
        texto: [
          'Al entrar en una cuenta de correo ficticia, después de escribir la contraseña el servicio pide un código de seis cifras enviado al móvil. Aunque alguien conociera la contraseña, también necesitaría ese código para entrar.',
          'Ctrl+Me nunca te pedirá tus contraseñas ni tus códigos.'
        ],
        imagen: 'assets/img/aprender-cuentas.svg',
        ancho: 640,
        alto: 420,
        alt: 'Inicio de sesión ficticio en dos pasos: contraseña y código',
        pie: 'Ilustración del ejemplo. Pantalla «Paso 1: contraseña»: correo persona@ejemplo.es, contraseña oculta y botón «Siguiente». Pantalla «Paso 2: código»: pide el código enviado al móvil, muestra 4 8 1 2 9 3 y avisa: «No compartas este código con nadie, aunque te lo pidan». Todos los datos son inventados.'
      },
      terminos: [
        ['Verificación en dos pasos', 'Segunda comprobación además de la contraseña, por ejemplo un código que llega al móvil. También se llama autenticación en dos factores.'],
        ['Gestor de contraseñas', 'Aplicación que guarda tus contraseñas protegidas con una clave principal y te ayuda a crear contraseñas distintas.'],
        ['Filtración de datos', 'Situación en la que información de un servicio, como correos o contraseñas, queda expuesta sin autorización.']
      ]
    },
    {
      id: 'ia',
      tema: 'ia',
      titulo: 'Cuida tus datos al usar IA',
      descripcion: 'Qué datos conviene no escribir en un chat de inteligencia artificial y cómo pedir ayuda sin compartirlos.',
      minutos: 3,
      // A07 (v3.0): resumen visual «De un vistazo» con lo esencial de los pasos
      vistazo: [['Relee', 'Quita los datos que no hacen falta.'], ['Sustituye', 'Usa expresiones generales en lugar de datos reales.'], ['Configura', 'Revisa el historial y la privacidad del servicio.']],
      introduccion: [
        'Los asistentes de inteligencia artificial (IA) generan respuestas a partir de lo que escribes o subes. Según el servicio y su configuración, esa información puede guardarse en tu historial, revisarse para mejorar el sistema o conservarse durante un tiempo.',
        'Por eso conviene escribir solo lo necesario para obtener la respuesta.'
      ],
      listaExtra: {
        titulo: 'Datos que conviene no compartir',
        elementos: [
          'Número del DNI, pasaporte u otros documentos de identidad.',
          'Contraseñas y códigos de verificación.',
          'Datos bancarios o de tarjetas.',
          'Tu dirección o tu ubicación exacta.',
          'Información sobre tu salud.',
          'Datos de otras personas sin su permiso.',
          'Fotos de documentos o capturas en las que se vean datos personales.'
        ]
      },
      pasosTitulo: 'Qué puedes hacer',
      pasos: [
        'Antes de enviar un mensaje, reléelo y quita los datos que no hacen falta para la respuesta.',
        'Sustituye los datos reales por expresiones generales, como «una persona de mi familia» o «[mi ciudad]».',
        'Recorta o tapa los datos de las imágenes y documentos antes de subirlos.',
        'Consulta la configuración de privacidad del servicio: algunos permiten borrar el historial o decidir si tus conversaciones se usan para entrenar el sistema.'
      ],
      ejemplo: {
        texto: [
          'Una persona necesita redactar una reclamación por una factura de la luz duplicada. En lugar de escribir su nombre, su DNI y su dirección, pide al asistente un texto con huecos y después completa sus datos en el documento, fuera del chat.'
        ],
        imagen: 'assets/img/aprender-ia.svg',
        ancho: 560,
        alto: 512,
        alt: 'Dos mensajes ficticios a una IA: con datos personales y sin ellos',
        pie: 'Ilustración del ejemplo. Arriba, marcado como «Evita», un mensaje que incluye nombre y apellidos, número del DNI y dirección completa. Abajo, marcado como «Mejor así», un mensaje que solo pide la reclamación y deja huecos para los datos.'
      },
      terminos: [
        ['Inteligencia artificial (IA) generativa', 'Sistemas que crean textos, imágenes o audio a partir de las instrucciones que escribes.'],
        ['Dato personal', 'Información que identifica a una persona o permite identificarla, como su nombre, su cara, su voz o su DNI.'],
        ['Entrenar un sistema', 'Usar datos para ajustar y mejorar el funcionamiento de una IA.']
      ]
    },
    {
      id: 'suplantacion',
      tema: 'suplantacion',
      titulo: 'Reconoce una suplantación de identidad',
      descripcion: 'Señales para detectar mensajes o perfiles que se hacen pasar por otra persona, empresa o entidad.',
      minutos: 4,
      // A07 (v3.0): resumen visual «De un vistazo» con lo esencial de los pasos
      vistazo: [['Para', 'No pulses el enlace ni contestes desde el mensaje.'], ['Comprueba', 'Por otra vía: la aplicación oficial o una llamada.'], ['Actúa', 'Si compartiste una contraseña, cámbiala, y denuncia el mensaje.']],
      introduccion: [
        'Hay suplantación de identidad cuando alguien se hace pasar por otra persona, una empresa o un organismo para conseguir datos, dinero o acceso a tus cuentas.',
        'Puede llegar por SMS, correo, aplicaciones de mensajería o redes sociales. A veces usa perfiles falsos de personas que conoces.'
      ],
      listaExtra: {
        titulo: 'Señales de alerta',
        elementos: [
          'Urgencia o amenaza: «tu cuenta se bloqueará hoy».',
          'Un remitente o una dirección web que no coincide exactamente con la oficial.',
          'Peticiones de contraseñas, códigos de verificación o datos bancarios.',
          'Enlaces o archivos que no esperabas.',
          'Un perfil recién creado de alguien conocido que te pide dinero o un favor urgente.'
        ]
      },
      pasosTitulo: 'Qué puedes hacer',
      pasos: [
        'No pulses el enlace ni contestes desde el propio mensaje.',
        'Comprueba por otra vía: abre la aplicación oficial o escribe tú la dirección de la web. Si el mensaje parece de alguien conocido, llámale.',
        'Si ya has compartido una contraseña, cámbiala cuanto antes desde la web o la aplicación oficial y revisa la actividad de la cuenta.',
        'Denuncia el mensaje o el perfil en la plataforma donde lo recibiste. Si se hacen pasar por ti, avisa a tus contactos.'
      ],
      ejemplo: {
        texto: [
          'Llega un SMS que dice ser de «BancoEjemplo». Mete prisa, incluye un enlace que no es la web oficial y pide un código. En lugar de pulsar el enlace, la persona abre la aplicación oficial de su banco para comprobar si hay algún aviso real.'
        ],
        imagen: 'assets/img/aprender-suplantacion.svg',
        ancho: 640,
        alto: 450,
        alt: 'SMS ficticio de suplantación con cuatro señales marcadas',
        pie: 'Ilustración del ejemplo. El mensaje dice: «AVISO: su cuenta será bloqueada HOY. Verifique sus datos aquí» seguido de un enlace y la petición de un código. Señales marcadas: 1, urgencia o amenaza; 2, enlace que no es la web oficial; 3, petición de un código; 4, remitente dudoso, porque el nombre que aparece se puede falsificar.'
      },
      terminos: [
        ['Suplantación de identidad', 'Hacerse pasar por otra persona o entidad para engañar.'],
        ['Phishing', 'Engaño con mensajes que imitan a una entidad conocida para conseguir datos. Cuando llega por SMS se suele llamar smishing.'],
        ['Dirección web', 'Texto que identifica una página, como www.ejemplo.es. Un pequeño cambio en ese texto puede llevar a una web falsa.']
      ],
      ayuda: [
        {
          texto: 'Tu Ayuda en Ciberseguridad de INCIBE (teléfono 017)',
          url: 'https://www.incibe.es/linea-de-ayuda-en-ciberseguridad',
          detalle: 'Servicio gratuito y confidencial para consultar dudas o problemas de ciberseguridad.'
        }
      ]
    },
    {
      id: 'contenido',
      tema: 'suplantacion',
      titulo: 'Qué hacer si usan tus fotos o vídeos sin permiso',
      descripcion: 'Pasos para actuar si alguien publica, comparte o modifica imágenes tuyas sin tu consentimiento.',
      minutos: 4,
      // A07 (v3.0): resumen visual «De un vistazo» con lo esencial de los pasos
      vistazo: [['Mantén la calma', 'No respondas si te presionan o amenazan.'], ['Guarda y denuncia', 'Haz capturas y usa la opción de la plataforma.'], ['Pide ayuda', 'A una persona de confianza y a los canales oficiales.']],
      introduccion: [
        'Alguien puede publicar una foto o un vídeo tuyo sin preguntarte, usarlo en un perfil falso o modificarlo con herramientas de inteligencia artificial.',
        'Actuar con orden te ayuda a pedir que se retire y a buscar apoyo. No es culpa tuya.'
      ],
      pasosTitulo: 'Qué puedes hacer',
      pasos: [
        'No respondas a quien lo ha publicado si te presiona o te amenaza.',
        'Guarda pruebas antes de que desaparezcan: capturas de pantalla en las que se vean el contenido, la fecha, el perfil que lo publicó y la dirección (enlace) de la publicación.',
        'Usa la opción de denunciar o reportar de la plataforma y elige el motivo que mejor encaje, por ejemplo contenido publicado sin permiso o suplantación.',
        'Pide ayuda a una persona de confianza. Si eres menor de edad, cuéntaselo a una persona adulta.',
        'Si el contenido es sexual o violento, puedes pedir su retirada urgente a la Agencia Española de Protección de Datos (AEPD) a través de su Canal prioritario.',
        'Si crees que puede tratarse de un delito, puedes informarte o presentar una denuncia ante la Policía Nacional, la Guardia Civil o la policía de tu comunidad autónoma.'
      ],
      ejemplo: {
        texto: [
          'Una persona descubre que un perfil desconocido usa una foto suya. Hace capturas en las que se ven la foto, la fecha y el nombre del perfil, copia el enlace, denuncia el perfil en la plataforma eligiendo el motivo «suplantación» y se lo cuenta a alguien de confianza.'
        ],
        imagen: 'assets/img/aprender-contenido.svg',
        ancho: 480,
        alto: 500,
        alt: 'Esquema de tres pasos ante una foto publicada sin permiso',
        pie: 'Ilustración del ejemplo. Paso 1, «Guarda pruebas»: una captura con la fecha, el perfil que lo publicó y el enlace. Paso 2, «Denuncia en la plataforma»: un botón «Denunciar» y la elección del motivo. Paso 3, «Pide ayuda»: una persona de confianza y los canales oficiales de ayuda.'
      },
      terminos: [
        ['Consentimiento', 'Permiso que das de forma libre para que alguien use tu imagen o tu información.'],
        ['Ultrasuplantación (deepfake)', 'Imagen, vídeo o audio creado o modificado con IA para que parezca que una persona dice o hace algo que no ha hecho.'],
        ['Denunciar en la plataforma', 'Avisar al servicio para que revise un contenido según sus normas. No es lo mismo que una denuncia ante la policía.']
      ],
      ayuda: [
        {
          texto: 'Canal prioritario de la AEPD',
          url: 'https://www.aepd.es/canalprioritario',
          detalle: 'Para pedir la retirada urgente de fotos, vídeos o audios de contenido sexual o violento publicados sin permiso.'
        },
        {
          texto: 'Tu Ayuda en Ciberseguridad de INCIBE (teléfono 017)',
          url: 'https://www.incibe.es/linea-de-ayuda-en-ciberseguridad',
          detalle: 'Servicio gratuito y confidencial para consultar dudas o problemas de ciberseguridad.'
        }
      ]
    }
  ];

  /* ---------- Internacionalización: textos en inglés ----------
     El español es el idioma original. Cada guía en inglés tiene la misma
     estructura que en GUIAS; los campos que no aparecen aquí (id, tema,
     minutos, url, tamaño de la imagen) se toman de la versión española. */
  var TEMAS_EN = {
    todos: 'All',
    privacidad: 'Privacy',
    cuentas: 'Accounts',
    ia: 'Artificial intelligence',
    suplantacion: 'Impersonation and personal content'
  };

  var AYUDA_INCIBE_EN = {
    texto: 'Tu Ayuda en Ciberseguridad, the helpline of INCIBE, the Spanish National Cybersecurity Institute (phone 017)',
    detalle: 'Free, confidential service for questions or problems about cybersecurity. Website in Spanish.'
  };

  var GUIAS_EN = {
    visibilidad: {
      vistazo: [['Before posting', 'Check who will be able to see it.'], ['On your profile', 'Review which parts are visible.'], ['Older posts', 'Change the audience of what shows most about you.']],
      titulo: 'Control who sees your posts',
      descripcion: 'Check who can see your posts and your profile before and after you share.',
      introduccion: [
        'Many social networks let you choose who can see each post: anyone, only your contacts or only you. This choice is usually called the audience.',
        'If you do not check it, a photo meant for your friends could reach people you do not know. A picture can also show more than it seems, such as the name of your street or your school.'
      ],
      pasosTitulo: 'What you can do',
      pasos: [
        'Before posting, look next to the post button to see who will be able to see it and check which option is selected.',
        'Check which parts of your profile are visible: photo, bio, contact list, school or workplace.',
        'Go through your old posts and change the audience of those that reveal more about you.',
        'Look at what appears in your photos apart from you: number plates, documents, the entrance to your home or signs with street names.',
        'If you cannot find an option, check the official help of the service. Menus change over time and can be different on a phone and on a computer.'
      ],
      ejemplo: {
        texto: [
          'Someone wants to share photos of a day trip only with their friends. Before tapping “Post”, they check the audience and change it from “Public” to “Friends”. They also notice that the name of their street can be read in the background, so they crop that part of the picture.'
        ],
        alt: 'Fictitious post with the audience set to “Friends”',
        pie: 'Illustration of the example. Marker 1 points to a sign with the street name that can be seen in the photo. Marker 2 points to the question “Who can see this?” with three options: “Public: anyone”, “Friends: only your contacts”, which is selected, and “Only me”.'
      },
      terminos: [
        ['Audience', 'The people who can see a post or a detail on your profile.'],
        ['Public profile', 'A profile whose content anyone who visits it can see, even if they are not one of your contacts.']
      ]
    },
    cuentas: {
      vistazo: [['Different passwords', 'One for each account, starting with your email.'], ['Second step', 'Turn on two-step verification.'], ['Codes', 'Never share them with anyone.']],
      titulo: 'Protect your accounts',
      descripcion: 'Use different passwords and turn on two-step verification for your most important accounts.',
      introduccion: [
        'If you use the same password for several accounts and one of them is leaked, whoever gets it can try it on the others. A data breach happens when the data of a service is exposed without permission.',
        'Using different passwords and adding a second step when you log in reduces that risk, although no measure removes it completely.'
      ],
      pasosTitulo: 'What you can do',
      pasos: [
        'Start with your most important accounts: email (it is used to recover the others), banking and social networks.',
        'Use a different password for each account. A long phrase made of several words is usually easier to remember than a short mix of symbols.',
        'If you find them hard to remember, consider using a password manager: an app that stores them securely and helps you create them.',
        'Turn on two-step verification whenever the service offers it. As well as your password, it will ask for a second proof, such as a code on your phone.',
        'Never share the verification codes you receive, even if someone who says they are from the service asks for them.',
        'Check your recovery details (backup email and phone number) and keep them up to date.'
      ],
      ejemplo: {
        texto: [
          'When logging in to a fictitious email account, after the password the service asks for a six-digit code sent to the phone. Even if someone knew the password, they would also need that code to get in.',
          'Ctrl+Me will never ask for your passwords or your codes.'
        ],
        alt: 'Fictitious two-step log-in: password and code',
        pie: 'Illustration of the example. Screen “Step 1: password”: email persona@ejemplo.es, hidden password and a “Next” button. Screen “Step 2: code”: asks for the code sent to the phone, shows 4 8 1 2 9 3 and warns: “Do not share this code with anyone, even if they ask you for it”. All the details are made up.'
      },
      terminos: [
        ['Two-step verification', 'A second check as well as the password, for example a code sent to your phone. It is also called two-factor authentication.'],
        ['Password manager', 'An app that stores your passwords protected by a main password and helps you create different passwords.'],
        ['Data breach', 'A situation in which information from a service, such as emails or passwords, is exposed without authorisation.']
      ]
    },
    ia: {
      vistazo: [['Reread', 'Remove the details that are not needed.'], ['Replace', 'Use general wording instead of real data.'], ['Settings', 'Check the service’s history and privacy settings.']],
      titulo: 'Look after your data when using AI',
      descripcion: 'Which details you should not type into an artificial intelligence chat and how to ask for help without sharing them.',
      introduccion: [
        'Artificial intelligence (AI) assistants generate answers from what you type or upload. Depending on the service and its settings, that information may be kept in your history, reviewed to improve the system or stored for a while.',
        'That is why it is a good idea to write only what is needed to get the answer.'
      ],
      listaExtra: {
        titulo: 'Details it is best not to share',
        elementos: [
          'The number of your ID card, passport or other identity documents.',
          'Passwords and verification codes.',
          'Bank or card details.',
          'Your address or your exact location.',
          'Information about your health.',
          'Other people’s details without their permission.',
          'Photos of documents or screenshots showing personal data.'
        ]
      },
      pasosTitulo: 'What you can do',
      pasos: [
        'Before sending a message, read it again and remove any details that are not needed for the answer.',
        'Replace real details with general expressions, such as “a member of my family” or “[my city]”.',
        'Crop or cover the personal details in images and documents before uploading them.',
        'Check the privacy settings of the service: some let you delete your history or decide whether your conversations are used to train the system.'
      ],
      ejemplo: {
        texto: [
          'Someone needs to write a complaint about a duplicated electricity bill. Instead of typing their name, ID number and address, they ask the assistant for a text with blanks and then fill in their details in the document, outside the chat.'
        ],
        alt: 'Two fictitious messages to an AI: with and without personal data',
        pie: 'Illustration of the example. At the top, marked “Avoid”, a message that includes a full name, an ID number and a full address. Below, marked “Better”, a message that only asks for the complaint and leaves blanks for the details.'
      },
      terminos: [
        ['Generative artificial intelligence (AI)', 'Systems that create text, images or audio from the instructions you type.'],
        ['Personal data', 'Information that identifies a person or makes it possible to identify them, such as their name, face, voice or ID number.'],
        ['Training a system', 'Using data to adjust and improve the way an AI works.']
      ]
    },
    suplantacion: {
      vistazo: [['Stop', 'Do not tap the link or reply from the message.'], ['Check', 'Another way: the official app or a phone call.'], ['Act', 'If you shared a password, change it, and report the message.']],
      titulo: 'Spot identity impersonation',
      descripcion: 'Signs that help you detect messages or profiles pretending to be another person, company or organisation.',
      introduccion: [
        'Impersonation happens when someone pretends to be another person, a company or a public body to get data, money or access to your accounts.',
        'It can arrive by text message, email, messaging apps or social networks. Sometimes it uses fake profiles of people you know.'
      ],
      listaExtra: {
        titulo: 'Warning signs',
        elementos: [
          'Urgency or threats: “your account will be blocked today”.',
          'A sender or a web address that does not exactly match the official one.',
          'Requests for passwords, verification codes or bank details.',
          'Links or files you were not expecting.',
          'A newly created profile of someone you know asking you for money or an urgent favour.'
        ]
      },
      pasosTitulo: 'What you can do',
      pasos: [
        'Do not tap the link or reply from the message itself.',
        'Check in another way: open the official app or type the website address yourself. If the message seems to come from someone you know, call them.',
        'If you have already shared a password, change it as soon as possible from the official website or app and check the activity of the account.',
        'Report the message or the profile on the platform where you received it. If someone is pretending to be you, warn your contacts.'
      ],
      ejemplo: {
        texto: [
          'A text message arrives that claims to be from “BancoEjemplo”. It rushes you, includes a link that is not the official website and asks for a code. Instead of tapping the link, the person opens the official app of their bank to check whether there is a real notice.'
        ],
        alt: 'Fictitious impersonation text message with four marked signs',
        pie: 'Illustration of the example. The message says: “NOTICE: your account will be blocked TODAY. Verify your details here” followed by a link and a request for a code. Signs marked: 1, urgency or threat; 2, a link that is not the official website; 3, a request for a code; 4, a suspicious sender, because the name shown can be faked.'
      },
      terminos: [
        ['Identity impersonation', 'Pretending to be another person or organisation in order to deceive.'],
        ['Phishing', 'A scam using messages that imitate a well-known organisation to obtain data. When it arrives by text message it is often called smishing.'],
        ['Web address', 'The text that identifies a page, such as www.ejemplo.es. A small change in that text can take you to a fake website.']
      ],
      ayuda: [AYUDA_INCIBE_EN]
    },
    contenido: {
      vistazo: [['Stay calm', 'Do not reply if you are pressured or threatened.'], ['Save and report', 'Take screenshots and use the platform’s report option.'], ['Get help', 'From someone you trust and from official channels.']],
      titulo: 'What to do if your photos or videos are used without permission',
      descripcion: 'Steps to take if someone posts, shares or edits images of you without your consent.',
      introduccion: [
        'Someone may post a photo or a video of you without asking, use it in a fake profile or edit it with artificial intelligence tools.',
        'Acting step by step helps you ask for it to be removed and find support. It is not your fault.'
      ],
      pasosTitulo: 'What you can do',
      pasos: [
        'Do not reply to whoever posted it if they pressure or threaten you.',
        'Keep evidence before it disappears: screenshots showing the content, the date, the profile that posted it and the address (link) of the post.',
        'Use the report option of the platform and choose the reason that fits best, for example content posted without permission or impersonation.',
        'Ask someone you trust for help. If you are under 18, tell an adult.',
        'If the content is sexual or violent, you can ask the Spanish Data Protection Agency (AEPD) to remove it urgently through its Priority Channel.',
        'If you think it may be a crime, you can get information or report it to the Policía Nacional, the Guardia Civil or the police of your autonomous community.'
      ],
      ejemplo: {
        texto: [
          'Someone discovers that an unknown profile is using a photo of them. They take screenshots showing the photo, the date and the name of the profile, copy the link, report the profile on the platform choosing “impersonation” as the reason and tell someone they trust.'
        ],
        alt: 'Three-step diagram for a photo posted without permission',
        pie: 'Illustration of the example. Step 1, “Keep evidence”: a screenshot with the date, the profile that posted it and the link. Step 2, “Report on the platform”: a “Report” button and choosing the reason. Step 3, “Ask for help”: someone you trust and the official help channels.'
      },
      terminos: [
        ['Consent', 'Permission you give freely for someone to use your image or your information.'],
        ['Deepfake', 'An image, video or audio created or edited with AI so that it looks as if a person says or does something they have not done.'],
        ['Reporting on the platform', 'Telling the service so that it reviews a piece of content according to its rules. It is not the same as reporting a crime to the police.']
      ],
      ayuda: [
        {
          texto: 'Priority Channel of the AEPD (Spanish Data Protection Agency)',
          detalle: 'To ask for the urgent removal of sexual or violent photos, videos or audio posted without permission. Website in Spanish.'
        },
        AYUDA_INCIBE_EN
      ]
    }
  };

  /* Textos fijos de aprender.html en inglés (los aplica comun.js) */
  var TEXTOS_HTML_EN = {
    'ap.meta': 'Learn: short Ctrl+Me guides to look after your privacy.',
    'ap.h1': 'Learn',
    'ap.intro': 'Short guides to look after your privacy',
    'ap.nota': 'You can read any guide without taking the test. They are general tips, not recommendations based on your answers.',
    'ap.noencontrada.titulo': 'The requested guide could not be found',
    'ap.noencontrada.texto': 'The link may not be correct. Choose one of the guides in the list.',
    'ap.form': 'Learn guides',
    'ap.buscar.etiqueta': 'Search content',
    'ap.buscar.ayuda': 'Type words from the title or the description. Capital letters and accents do not matter.',
    'ap.buscar.boton': 'Search',
    'ap.filtros': 'Filter by topic',
    'ap.tema.todos': TEMAS_EN.todos,
    'ap.tema.privacidad': TEMAS_EN.privacidad,
    'ap.tema.cuentas': TEMAS_EN.cuentas,
    'ap.tema.ia': TEMAS_EN.ia,
    'ap.tema.suplantacion': TEMAS_EN.suplantacion,
    'ap.restablecer': 'Reset search and filters',
    'ap.guias': 'Guides',
    'ap.sin.titulo': 'No guides match',
    'ap.mostrar': 'Show all guides',
    'ap.criterios.quitar': 'Clear search and filters'
  };

  /* Textos que genera este archivo, en los dos idiomas */
  var UI = {
    es: {
      tema: 'Tema: ',
      lectura: function (m) { return 'Lectura estimada: ' + m + ' min'; },
      leer: 'Leer la guía',
      volver: 'Volver a las guías',
      volverTest: 'Volver a mis resultados del test',
      vistazo: 'De un vistazo',
      vistazoPie: function (seccion) { return 'Resumen de la guía en tres pasos. El detalle completo está en «' + seccion + '».'; },
      marcar: 'Marcar como leída',
      desmarcar: 'Marcar como no leída',
      completada: 'Has completado esta guía',
      anuncioDesmarcar: 'La guía ya no está marcada como leída.',
      leida: 'Leída',
      estadoLeida: 'Estado: leída',
      errorGuardar: ' No se ha podido guardar en este navegador: se recordará solo mientras la página esté abierta.',
      verTodas: 'Ver todas las guías',
      indice: 'En esta guía',
      criterios: function (q, nombreTema) {
        var partes = [];
        if (nombreTema) { partes.push('tema «' + nombreTema + '»'); }
        if (q) { partes.push('búsqueda «' + q + '»'); }
        return 'Filtros activos: ' + partes.join(' y ') + '.';
      },
      formato: 'Formato: texto con ilustración',
      porQue: 'Por qué es importante',
      ejemplo: 'Ejemplo',
      terminos: 'Palabras clave',
      ayuda: 'Dónde pedir ayuda',
      aviso: 'Los ejemplos de esta guía son ficticios. Ctrl+Me no consulta tus cuentas ni muestra datos detectados sobre ti.',
      tituloPagina: 'Aprender',
      sinTexto: 'Prueba con otras palabras, revisa cómo están escritas o elige otro tema.',
      resultados: function (n, q, tema, nombreTema) {
        var criterios = (q ? ' para «' + q + '»' : '') + (tema !== 'todos' ? ' en el tema ' + nombreTema : '');
        if (n === 0) { return 'No se ha encontrado ninguna guía' + criterios + '.'; }
        if (!criterios) { return 'Se muestran las ' + n + ' guías disponibles.'; }
        return n + ' ' + (n === 1 ? 'guía encontrada' : 'guías encontradas') + criterios + '.';
      }
    },
    en: {
      tema: 'Topic: ',
      lectura: function (m) { return 'Estimated reading time: ' + m + ' min'; },
      leer: 'Read the guide',
      volver: 'Back to the guides',
      volverTest: 'Back to my test results',
      vistazo: 'At a glance',
      vistazoPie: function (seccion) { return 'Summary of the guide in three steps. The full details are in “' + seccion + '”.'; },
      marcar: 'Mark as read',
      desmarcar: 'Mark as unread',
      completada: 'You have completed this guide',
      anuncioDesmarcar: 'The guide is no longer marked as read.',
      leida: 'Read',
      estadoLeida: 'Status: read',
      errorGuardar: ' It could not be saved in this browser: it will only be remembered while the page is open.',
      verTodas: 'See all guides',
      indice: 'In this guide',
      criterios: function (q, nombreTema) {
        var partes = [];
        if (nombreTema) { partes.push('topic “' + nombreTema + '”'); }
        if (q) { partes.push('search “' + q + '”'); }
        return 'Active filters: ' + partes.join(' and ') + '.';
      },
      formato: 'Format: text with illustration',
      porQue: 'Why it matters',
      ejemplo: 'Example',
      terminos: 'Key terms',
      ayuda: 'Where to get help',
      aviso: 'The examples in this guide are fictitious. Ctrl+Me does not access your accounts or show data detected about you.',
      tituloPagina: 'Learn',
      sinTexto: 'Try other words, check how they are spelt or choose another topic.',
      resultados: function (n, q, tema, nombreTema) {
        var criterios = (q ? ' for “' + q + '”' : '') + (tema !== 'todos' ? ' in the topic ' + nombreTema : '');
        if (n === 0) { return 'No guide found' + criterios + '.'; }
        if (!criterios) { return 'Showing all ' + n + ' guides.'; }
        return n + ' ' + (n === 1 ? 'guide found' : 'guides found') + criterios + '.';
      }
    }
  };

  function idioma() {
    return window.CtrlMe && window.CtrlMe.idioma ? window.CtrlMe.idioma() : 'es';
  }

  function ui() {
    return UI[idioma()] || UI.es;
  }

  function nombreTema(tema) {
    return idioma() === 'en' ? TEMAS_EN[tema] : TEMAS[tema];
  }

  /* Devuelve la guía en el idioma actual (copia; no modifica GUIAS) */
  function localizar(guia) {
    if (idioma() !== 'en' || !GUIAS_EN[guia.id]) {
      return guia;
    }
    var en = GUIAS_EN[guia.id];
    var copia = {};
    var k;
    for (k in guia) { copia[k] = guia[k]; }
    for (k in en) {
      if (k !== 'ejemplo' && k !== 'ayuda') { copia[k] = en[k]; }
    }
    copia.ejemplo = {};
    for (k in guia.ejemplo) { copia.ejemplo[k] = guia.ejemplo[k]; }
    for (k in en.ejemplo) { copia.ejemplo[k] = en.ejemplo[k]; }
    copia.ejemplo.imagen = guia.ejemplo.imagen.replace('.svg', '-en.svg');
    if (guia.ayuda) {
      copia.ayuda = guia.ayuda.map(function (a, i) {
        var t = en.ayuda && en.ayuda[i] ? en.ayuda[i] : {};
        return { url: a.url, texto: t.texto || a.texto, detalle: t.detalle || a.detalle, hreflang: 'es' };
      });
    }
    return copia;
  }

  if (window.CtrlMe && window.CtrlMe.registrarTextos) {
    window.CtrlMe.registrarTextos(TEXTOS_HTML_EN);
  }

  /* ---------- Referencias al DOM ---------- */
  var normalizar = window.CtrlMe ? window.CtrlMe.normalizarTexto : function (t) {
    return String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  };
  var anunciar = window.CtrlMe ? window.CtrlMe.anunciar : function (region, mensaje) {
    region.textContent = mensaje;
  };

  var vistaListado = document.getElementById('vista-listado');
  var vistaGuia = document.getElementById('vista-guia');
  var tituloListado = document.getElementById('titulo-aprender');
  var formulario = document.getElementById('form-busqueda');
  var campo = document.getElementById('campo-busqueda');
  var botonesFiltro = Array.prototype.slice.call(document.querySelectorAll('.filtro'));
  var botonRestablecer = document.getElementById('boton-restablecer');
  var tituloResultados = document.getElementById('titulo-resultados');
  var estadoResultados = document.getElementById('estado-resultados');
  var sinResultados = document.getElementById('sin-resultados');
  var textoSinResultados = document.getElementById('texto-sin-resultados');
  var botonMostrarTodas = document.getElementById('boton-mostrar-todas');
  var lista = document.getElementById('lista-guias');
  var avisoNoEncontrada = document.getElementById('aviso-guia-no-encontrada');
  var criteriosActivos = document.getElementById('criterios-activos');
  var textoCriterios = document.getElementById('texto-criterios');
  var botonQuitarCriterios = document.getElementById('boton-quitar-criterios');

  /* U02 (v3.0): orígenes admitidos para volver desde una guía. Solo se
     aceptan rutas internas de esta lista; cualquier otro valor se ignora. */
  var ORIGENES = {
    test: { href: 'test.html', etiqueta: 'volverTest' }
  };

  /* U08 (v3.0): guías marcadas como leídas. Clave nueva propia de Aprender
     (no toca las del Test, Huella ni las preferencias). Si el navegador no
     permite guardar, el estado se mantiene solo mientras la página está abierta. */
  var CLAVE_LEIDAS = 'ctrlme-aprender-leidas';
  var leidasMemoria = null;

  function leerLeidas() {
    if (leidasMemoria) { return leidasMemoria.slice(); }
    try {
      var datos = JSON.parse(window.localStorage.getItem(CLAVE_LEIDAS) || '[]');
      return Array.isArray(datos) ? datos.filter(function (id) { return typeof id === 'string' && buscarGuia(id); }) : [];
    } catch (e) {
      return [];
    }
  }

  function guardarLeidas(lista) {
    try {
      window.localStorage.setItem(CLAVE_LEIDAS, JSON.stringify(lista));
      leidasMemoria = null;
      return true;
    } catch (e) {
      leidasMemoria = lista.slice();
      return false;
    }
  }

  function estaLeida(id) {
    return leerLeidas().indexOf(id) !== -1;
  }

  var TITULO_BASE = 'Ctrl+Me';
  var ruta = window.location.pathname;

  /* Estado actual del listado y de la vista */
  var estado = { q: '', tema: 'todos', origen: '' };
  var guiaActual = null;

  /* ---------- Utilidades ---------- */
  function buscarGuia(id) {
    for (var i = 0; i < GUIAS.length; i++) {
      if (GUIAS[i].id === id) {
        return GUIAS[i];
      }
    }
    return null;
  }

  function temaValido(tema) {
    return Object.prototype.hasOwnProperty.call(TEMAS, tema) ? tema : 'todos';
  }

  function crearURL(params) {
    var busqueda = new URLSearchParams();
    if (params.guia) {
      busqueda.set('guia', params.guia);
    }
    if (params.q) {
      busqueda.set('q', params.q);
    }
    if (params.tema && params.tema !== 'todos') {
      busqueda.set('tema', params.tema);
    }
    if (params.guia && params.origen && ORIGENES[params.origen]) {
      busqueda.set('origen', params.origen);
    }
    var cadena = busqueda.toString();
    return ruta + (cadena ? '?' + cadena : '');
  }

  function leerURL() {
    var params = new URLSearchParams(window.location.search);
    return {
      guia: params.get('guia') || '',
      q: (params.get('q') || '').trim(),
      tema: temaValido(params.get('tema') || 'todos'),
      origen: ORIGENES[params.get('origen')] ? params.get('origen') : ''
    };
  }

  function escaparHTML(texto) {
    return String(texto)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ---------- Filtrado (RF07) ---------- */
  function filtrarGuias(q, tema) {
    var palabras = normalizar(q).split(/\s+/).filter(Boolean);
    return GUIAS.filter(function (guia) {
      if (tema !== 'todos' && guia.tema !== tema) {
        return false;
      }
      var g = localizar(guia);
      var texto = normalizar(g.titulo + ' ' + g.descripcion);
      return palabras.every(function (palabra) {
        return texto.indexOf(palabra) !== -1;
      });
    });
  }

  function mensajeResultados(n, q, tema) {
    return ui().resultados(n, q, tema, nombreTema(tema));
  }

  /* ---------- Pintar el listado ---------- */
  function crearTarjeta(guiaOriginal) {
    var guia = localizar(guiaOriginal);
    var t = ui();
    var href = crearURL({ guia: guia.id, q: estado.q, tema: estado.tema });
    return '' +
      '<li>' +
        '<article class="tarjeta tarjeta-guia">' +
          '<h3 class="tarjeta-guia__titulo">' + escaparHTML(guia.titulo) + '</h3>' +
          '<p class="tarjeta-guia__tema"><span class="solo-lector">' + t.tema + '</span><span class="etiqueta">' + escaparHTML(nombreTema(guia.tema)) + '</span></p>' +
          '<p>' + escaparHTML(guia.descripcion) + '</p>' +
          '<p class="tarjeta-guia__meta">' +
            '<svg class="tarjeta-guia__icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>' +
            t.lectura(guia.minutos) +
            (estaLeida(guia.id) ? ' <span class="tarjeta-guia__leida"><span aria-hidden="true">✓ </span>' + t.leida + '</span>' : '') +
          '</p>' +
          '<a class="boton boton--secundario tarjeta-guia__enlace" href="' + escaparHTML(href) + '" data-guia="' + guia.id + '">' +
            t.leer + '<span class="solo-lector"> ' + (idioma() === 'en' ? '“' + escaparHTML(guia.titulo) + '”' : '«' + escaparHTML(guia.titulo) + '»') + '</span>' +
            '<svg class="boton__icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>' +
          '</a>' +
        '</article>' +
      '</li>';
  }

  function actualizarControles() {
    campo.value = estado.q;
    botonesFiltro.forEach(function (boton) {
      boton.setAttribute('aria-pressed', boton.getAttribute('data-tema') === estado.tema ? 'true' : 'false');
    });
  }

  function pintarListado(anunciarCambio) {
    var encontradas = filtrarGuias(estado.q, estado.tema);
    lista.innerHTML = encontradas.map(crearTarjeta).join('');
    lista.hidden = encontradas.length === 0;
    sinResultados.hidden = encontradas.length !== 0;

    if (encontradas.length === 0) {
      textoSinResultados.textContent = ui().sinTexto;
    }

    var hayCriterios = Boolean(estado.q) || estado.tema !== 'todos';
    criteriosActivos.hidden = !hayCriterios;
    if (hayCriterios) {
      textoCriterios.textContent = ui().criterios(estado.q, estado.tema !== 'todos' ? nombreTema(estado.tema) : '');
    }

    var mensaje = mensajeResultados(encontradas.length, estado.q, estado.tema);
    if (anunciarCambio) {
      anunciar(estadoResultados, mensaje);
    } else {
      estadoResultados.textContent = mensaje;
    }
  }

  /* Cambia la consulta o el tema sin crear entradas nuevas en el historial */
  function aplicarCriterios(q, tema) {
    estado.q = q;
    estado.tema = temaValido(tema);
    avisoNoEncontrada.hidden = true;
    actualizarControles();
    history.replaceState({ vista: 'listado', q: estado.q, tema: estado.tema }, '', crearURL(estado));
    pintarListado(true);
  }

  /* ---------- Pintar el detalle (RF07, RF09) ---------- */
  function htmlGuia(guiaOriginal) {
    var guia = localizar(guiaOriginal);
    var t = ui();
    var hrefVolver = escaparHTML(crearURL({ q: estado.q, tema: estado.tema }));
    var origen = ORIGENES[estado.origen];
    var hrefOrigen = origen ? escaparHTML(origen.href + '#consejo-' + guia.id) : '';
    var iconoVolver = '<svg class="boton__icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg>';
    var partes = [];

    partes.push(
      origen
        ? '<p class="guia__volver"><a class="enlace-volver" href="' + hrefOrigen + '" data-volver-origen>' + iconoVolver + t[origen.etiqueta] + '</a>' +
          ' <a class="guia__otras" href="' + hrefVolver + '" data-volver>' + t.verTodas + '</a></p>'
        : '<p class="guia__volver"><a class="enlace-volver" href="' + hrefVolver + '" data-volver>' + iconoVolver + t.volver + '</a></p>',
      '<header class="guia__cabecera">',
        '<p class="guia__tema"><span class="solo-lector">' + t.tema + '</span><span class="etiqueta">' + escaparHTML(nombreTema(guia.tema)) + '</span></p>',
        '<h1 id="titulo-guia" tabindex="-1">' + escaparHTML(guia.titulo) + '</h1>',
        '<p class="introduccion">' + escaparHTML(guia.descripcion) + '</p>',
        '<ul class="guia__meta">',
          '<li>' + t.lectura(guia.minutos) + '</li>',
          '<li>' + t.formato + '</li>',
          (estaLeida(guia.id) ? '<li class="guia__meta-leida"><span aria-hidden="true">✓ </span>' + t.estadoLeida + '</li>' : ''),
        '</ul>',
      '</header>'
    );

    // Índice de la guía (v3.0): orienta en contenidos largos
    var indice = [['guia-vistazo', t.vistazo], ['guia-por-que', t.porQue]];
    if (guia.listaExtra) { indice.push(['guia-extra', guia.listaExtra.titulo]); }
    indice.push(['guia-pasos', guia.pasosTitulo], ['guia-ejemplo', t.ejemplo], ['guia-terminos', t.terminos]);
    if (guia.ayuda && guia.ayuda.length) { indice.push(['guia-ayuda', t.ayuda]); }
    partes.push(
      '<nav class="indice-guia" aria-labelledby="guia-indice"><h2 id="guia-indice" class="indice-guia__titulo">' + t.indice + '</h2><ol>' +
      indice.map(function (e) { return '<li><a href="#' + e[0] + '" data-salto>' + escaparHTML(e[1]) + '</a></li>'; }).join('') +
      '</ol></nav>'
    );

    // A07 (v3.0): resumen visual por pasos. Es texto (no imagen), así que
    // no necesita alternativa aparte; no depende del color (números y textos).
    partes.push(
      '<section class="vistazo" aria-labelledby="guia-vistazo"><h2 id="guia-vistazo" tabindex="-1">' + t.vistazo + '</h2>' +
      '<figure class="vistazo__figura"><ol class="vistazo__pasos">' +
      guia.vistazo.map(function (paso) {
        return '<li class="vistazo__paso"><span class="vistazo__titulo">' + escaparHTML(paso[0]) + '</span><span class="vistazo__texto">' + escaparHTML(paso[1]) + '</span></li>';
      }).join('') +
      '</ol><figcaption>' + escaparHTML(t.vistazoPie(guia.pasosTitulo)) + '</figcaption></figure></section>'
    );

    partes.push('<section aria-labelledby="guia-por-que"><h2 id="guia-por-que" tabindex="-1">' + t.porQue + '</h2>');
    guia.introduccion.forEach(function (p) {
      partes.push('<p>' + escaparHTML(p) + '</p>');
    });
    partes.push('</section>');

    if (guia.listaExtra) {
      partes.push(
        '<section aria-labelledby="guia-extra"><h2 id="guia-extra" tabindex="-1">' + escaparHTML(guia.listaExtra.titulo) + '</h2><ul>' +
        guia.listaExtra.elementos.map(function (e) { return '<li>' + escaparHTML(e) + '</li>'; }).join('') +
        '</ul></section>'
      );
    }

    partes.push(
      '<section aria-labelledby="guia-pasos"><h2 id="guia-pasos" tabindex="-1">' + escaparHTML(guia.pasosTitulo) + '</h2><ol class="guia__pasos">' +
      guia.pasos.map(function (p) { return '<li>' + escaparHTML(p) + '</li>'; }).join('') +
      '</ol></section>'
    );

    var ej = guia.ejemplo;
    partes.push('<section class="guia__ejemplo" aria-labelledby="guia-ejemplo"><h2 id="guia-ejemplo" tabindex="-1">' + t.ejemplo + '</h2>');
    ej.texto.forEach(function (p) {
      partes.push('<p>' + escaparHTML(p) + '</p>');
    });
    partes.push(
      '<figure class="figura">' +
        '<img src="' + ej.imagen + '" alt="' + escaparHTML(ej.alt) + '" width="' + ej.ancho + '" height="' + ej.alto + '">' +
        '<figcaption>' + escaparHTML(ej.pie) + '</figcaption>' +
      '</figure>' +
      '</section>'
    );

    partes.push(
      '<section class="glosario" aria-labelledby="guia-terminos"><h2 id="guia-terminos" tabindex="-1">' + t.terminos + '</h2><dl>' +
      guia.terminos.map(function (t) {
        return '<div class="glosario__item"><dt>' + escaparHTML(t[0]) + '</dt><dd>' + escaparHTML(t[1]) + '</dd></div>';
      }).join('') +
      '</dl></section>'
    );

    if (guia.ayuda && guia.ayuda.length) {
      partes.push(
        '<section aria-labelledby="guia-ayuda"><h2 id="guia-ayuda" tabindex="-1">' + t.ayuda + '</h2><ul class="guia__ayuda">' +
        guia.ayuda.map(function (a) {
          return '<li><a href="' + escaparHTML(a.url) + '"' + (a.hreflang ? ' hreflang="' + a.hreflang + '"' : '') + ' rel="noopener">' + escaparHTML(a.texto) + '</a>. ' + escaparHTML(a.detalle) + '</li>';
        }).join('') +
        '</ul></section>'
      );
    }

    // U08 (v3.0): finalización de la guía. La guía no se marca sola al abrirla.
    var leida = estaLeida(guia.id);
    partes.push(
      '<div class="guia__lectura">' +
        '<p class="guia__estado-lectura" id="guia-estado-lectura"' + (leida ? '' : ' hidden') + '>' +
          '<svg class="boton__icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.5 2.5L16 9.5"/></svg>' +
          '<span>' + t.completada + '</span></p>' +
        '<button type="button" class="boton ' + (leida ? 'boton--secundario' : 'boton--principal') + '" data-leida>' + (leida ? t.desmarcar : t.marcar) + '</button>' +
        '<p class="solo-lector" role="status" id="guia-anuncio-lectura"></p>' +
      '</div>'
    );

    partes.push(
      '<div class="aviso aviso--info guia__aviso">' +
        '<svg class="aviso__icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.5v.5"/></svg>' +
        '<p>' + t.aviso + '</p>' +
      '</div>',
      origen
        ? '<p class="acciones"><a class="boton boton--secundario" href="' + hrefOrigen + '" data-volver-origen>' + iconoVolver + t[origen.etiqueta] + '</a>' +
          '<a class="boton boton--secundario" href="' + hrefVolver + '" data-volver>' + t.verTodas + '</a></p>'
        : '<p class="acciones"><a class="boton boton--secundario" href="' + hrefVolver + '" data-volver>' + iconoVolver + t.volver + '</a></p>'
    );

    return partes.join('');
  }

  /* ---------- Cambio de vistas ---------- */
  function mostrarGuia(guia, enfocar) {
    guiaActual = guia.id;
    vistaGuia.innerHTML = htmlGuia(guia);
    // La referencia se añade cuando el título existe (evita una referencia ARIA rota)
    vistaGuia.setAttribute('aria-labelledby', 'titulo-guia');
    vistaListado.hidden = true;
    vistaGuia.hidden = false;
    document.title = localizar(guia).titulo + ' · ' + ui().tituloPagina + ' · ' + TITULO_BASE;
    if (enfocar) {
      window.scrollTo(0, 0);
      var titulo = document.getElementById('titulo-guia');
      titulo.focus({ preventScroll: true });
    }
  }

  function mostrarListado(guiaOrigen) {
    guiaActual = null;
    vistaGuia.hidden = true;
    vistaGuia.innerHTML = '';
    vistaGuia.removeAttribute('aria-labelledby');
    vistaListado.hidden = false;
    document.title = ui().tituloPagina + ' · ' + TITULO_BASE;
    actualizarControles();
    pintarListado(false);

    if (guiaOrigen && (estado.q || estado.tema !== 'todos')) {
      // Al volver con criterios activos se anuncia cuántas guías hay
      anunciar(estadoResultados, estadoResultados.textContent);
    }

    if (guiaOrigen) {
      // Devuelve el foco al enlace desde el que se abrió la guía
      var origen = lista.querySelector('[data-guia="' + guiaOrigen + '"]');
      if (origen) {
        origen.focus();
      } else {
        tituloListado.focus();
      }
    }
  }

  /* Aplica a la página el estado guardado en el historial o en la dirección */
  function aplicarEstado(datos, enfocar) {
    var anterior = guiaActual;
    estado.q = datos.q || '';
    estado.tema = temaValido(datos.tema || 'todos');
    estado.origen = datos.guia && ORIGENES[datos.origen] ? datos.origen : '';

    var guia = datos.guia ? buscarGuia(datos.guia) : null;
    if (guia) {
      avisoNoEncontrada.hidden = true;
      mostrarGuia(guia, enfocar);
    } else {
      mostrarListado(enfocar ? anterior : null);
    }
  }

  /* ---------- Eventos ---------- */
  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    aplicarCriterios(campo.value.trim(), estado.tema);
  });

  botonesFiltro.forEach(function (boton) {
    boton.addEventListener('click', function () {
      aplicarCriterios(campo.value.trim(), boton.getAttribute('data-tema'));
    });
  });

  botonRestablecer.addEventListener('click', function () {
    aplicarCriterios('', 'todos');
  });

  botonQuitarCriterios.addEventListener('click', function () {
    aplicarCriterios('', 'todos');
    // El botón desaparece: el foco pasa al encabezado de los resultados
    tituloResultados.focus();
  });

  botonMostrarTodas.addEventListener('click', function () {
    aplicarCriterios('', 'todos');
    // El botón desaparece: el foco pasa al encabezado de los resultados
    tituloResultados.focus();
  });

  function esClicNormal(evento) {
    return evento.button === 0 && !evento.ctrlKey && !evento.metaKey && !evento.shiftKey && !evento.altKey;
  }

  lista.addEventListener('click', function (evento) {
    var enlace = evento.target.closest('a[data-guia]');
    if (!enlace || !esClicNormal(evento)) {
      return;
    }
    var guia = buscarGuia(enlace.getAttribute('data-guia'));
    if (!guia) {
      return;
    }
    evento.preventDefault();
    history.pushState(
      { vista: 'guia', guia: guia.id, q: estado.q, tema: estado.tema, desdeListado: true },
      '',
      crearURL({ guia: guia.id, q: estado.q, tema: estado.tema })
    );
    mostrarGuia(guia, true);
  });

  vistaGuia.addEventListener('click', function (evento) {
    if (!esClicNormal(evento)) {
      return;
    }

    // U08: marcar o desmarcar la guía como leída
    var botonLeida = evento.target.closest('button[data-leida]');
    if (botonLeida && guiaActual) {
      var lista = leerLeidas();
      var posicion = lista.indexOf(guiaActual);
      var ahoraLeida = posicion === -1;
      if (ahoraLeida) { lista.push(guiaActual); } else { lista.splice(posicion, 1); }
      var guardado = guardarLeidas(lista);
      var tx = ui();
      botonLeida.textContent = ahoraLeida ? tx.desmarcar : tx.marcar;
      botonLeida.classList.toggle('boton--principal', !ahoraLeida);
      botonLeida.classList.toggle('boton--secundario', ahoraLeida);
      document.getElementById('guia-estado-lectura').hidden = !ahoraLeida;
      anunciar(document.getElementById('guia-anuncio-lectura'), (ahoraLeida ? tx.completada + '.' : tx.anuncioDesmarcar) + (guardado ? '' : tx.errorGuardar));
      return;
    }

    // Índice: salta a la sección sin añadir entradas al historial
    var salto = evento.target.closest('a[data-salto]');
    if (salto) {
      var destino = document.getElementById(salto.getAttribute('href').slice(1));
      if (destino) {
        evento.preventDefault();
        destino.focus({ preventScroll: true });
        destino.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      }
      return;
    }

    // U02: volver al módulo de origen (solo rutas de ORIGENES)
    var volverOrigen = evento.target.closest('a[data-volver-origen]');
    if (volverOrigen) {
      var origen = ORIGENES[estado.origen];
      if (!origen) {
        return;
      }
      evento.preventDefault();
      var referencia = null;
      try { referencia = new URL(document.referrer); } catch (e) { referencia = null; }
      var vieneDelOrigen = referencia && referencia.origin === window.location.origin &&
        referencia.pathname.split('/').pop() === origen.href;
      // El módulo de origen devuelve el foco al consejo desde el que se abrió
      try { window.sessionStorage.setItem('ctrlme.volver-desde-guia', JSON.stringify({ destino: origen.href, guia: guiaActual })); } catch (e) { /* sin almacenamiento de sesión */ }
      if (vieneDelOrigen && history.state && !history.state.desdeListado && history.length > 1) {
        // Se llegó desde ese módulo: Atrás conserva su estado y su posición
        history.back();
      } else {
        window.location.href = volverOrigen.getAttribute('href');
      }
      return;
    }

    var enlace = evento.target.closest('a[data-volver]');
    if (!enlace) {
      return;
    }
    evento.preventDefault();
    if (history.state && history.state.desdeListado) {
      // Se llegó desde el listado: volver es lo mismo que el botón Atrás
      history.back();
      return;
    }
    // Se entró directamente a la guía (o desde otro módulo): el listado se
    // abre como una página nueva
    estado.origen = '';
    var origen = guiaActual;
    history.pushState({ vista: 'listado', q: estado.q, tema: estado.tema }, '', crearURL(estado));
    mostrarListado(origen);
  });

  /* Cambio de idioma desde el panel de preferencias: se vuelve a pintar
     la vista actual sin mover el foco (sigue en el panel). */
  document.addEventListener('ctrlme:idioma', function () {
    var guia = guiaActual ? buscarGuia(guiaActual) : null;
    if (guia) {
      mostrarGuia(guia, false);
    } else {
      document.title = ui().tituloPagina + ' · ' + TITULO_BASE;
      pintarListado(false);
    }
  });

  window.addEventListener('popstate', function (evento) {
    var datos = evento.state || leerURL();
    aplicarEstado(datos, true);
  });

  /* ---------- Inicio ---------- */
  function iniciar() {
    var datos = leerURL();
    var guia = datos.guia ? buscarGuia(datos.guia) : null;

    if (datos.guia && !guia) {
      // Dirección con una guía inexistente: se muestra el listado con un aviso
      datos.guia = '';
      avisoNoEncontrada.hidden = false;
    }

    history.replaceState(
      { vista: guia ? 'guia' : 'listado', guia: guia ? guia.id : '', q: datos.q, tema: datos.tema, origen: guia ? datos.origen : '', desdeListado: false },
      '',
      crearURL({ guia: guia ? guia.id : '', q: datos.q, tema: datos.tema, origen: guia ? datos.origen : '' })
    );
    aplicarEstado(datos, false);
  }

  iniciar();
})();
