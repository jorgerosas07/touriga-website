// Privacy policy, cookie policy and legal notice, in the three languages of the site.
// DRAFT for review by a lawyer. Text in [square brackets] is still to be confirmed or filled in by the company.

export type LegalSection = { h: string; p?: string[]; ul?: string[] }
export type LegalDoc = { title: string; description: string; updated: string; sections: LegalSection[] }
export type LegalSlug = 'privacy' | 'cookies' | 'legal'
export const LEGAL_SLUGS: LegalSlug[] = ['privacy', 'cookies', 'legal']

const EMAIL = 'tourigaporto@gmail.com'

const en: Record<LegalSlug, LegalDoc> = {
  privacy: {
    title: 'Privacy Policy',
    description: 'How Quinta da Touriga-Chã collects, uses and protects personal data sent through this website.',
    updated: 'Last updated: December 2026',
    sections: [
      { h: '1. Who is responsible for your data', p: [
        'The controller of the personal data processed through this website is Jorge Rosas, Vinhos - Unipessoal Lda (“Quinta da Touriga-Chã”, “we”), NIPC 505 289 369, with registered office at Apartado 17, Quinta da Touriga, Chã, 5150-909 Vila Nova de Foz Côa, Portugal.',
        `For anything about your personal data, write to ${EMAIL}.`,
      ] },
      { h: '2. What data we collect', p: ['We collect only what you choose to send us and what is needed to run the site:'], ul: [
        'Contact form: your name, email address, country and message. The form opens your own email program with the message ready to send, so nothing reaches us unless you send it.',
        'Email correspondence: the data you include in messages you send us, and our replies.',
        'Technical data: like most websites, our hosting provider records technical data when a page is requested (IP address, date and time, browser and page requested) for security and to keep the site working.',
        'Age confirmation: a cookie that records that you confirmed you are of legal drinking age (see the Cookie Policy). It does not identify you.',
        'Visit statistics: we use Vercel Web Analytics to count visits and see which pages are read, from which countries and on which devices. It uses no cookies and does not follow you across websites or identify you; it works with anonymous, aggregated data.',
      ] },
      { h: '3. Why we use it and on what legal basis', ul: [
        'To answer your questions and requests, including visits to the estate and enquiries from importers and distributors. Legal basis: steps taken at your request before entering a contract, and our legitimate interest in answering those who write to us (Article 6(1)(b) and (f) GDPR).',
        'To keep the website secure and working, and to understand in aggregate how it is used so we can improve it. Legal basis: our legitimate interest (Article 6(1)(f) GDPR).',
        'To meet legal obligations, where they apply (Article 6(1)(c) GDPR).',
      ], p: ['We do not use your data for automated decisions or profiling, and we do not sell it.'] },
      { h: '4. How long we keep it', p: [
        'We keep messages and the data in them for as long as needed to answer you and, if a commercial relationship follows, for as long as it lasts and the law requires. If none follows, we delete them [up to 24 months] after the last contact. Technical data kept by the hosting provider is deleted according to its own retention periods.',
      ] },
      { h: '5. Who receives your data', p: ['We share data only with service providers that work on our behalf and under our instructions, and with authorities when the law requires it:'], ul: [
        'The hosting provider of the website (Vercel Inc., United States).',
        'The email provider we use to receive your messages (Google Ireland Limited / Google LLC).',
      ] },
      { h: '6. Transfers outside the European Union', p: [
        'Some of these providers are based in, or may process data in, the United States. Such transfers rely on the European Commission’s adequacy decision for companies certified under the EU–US Data Privacy Framework or, where that does not apply, on the Standard Contractual Clauses.',
      ] },
      { h: '7. Your rights', p: ['Under the GDPR you have the right to:'], ul: [
        'access the data we hold about you;', 'have inaccurate data corrected;', 'have your data erased, in the cases the law provides;', 'restrict or object to the processing of your data;', 'receive your data in a common format (portability);', 'withdraw any consent you have given, at any time, without affecting what was done before.',
      ] },
      { h: '8. How to use your rights and complain', p: [
        `To use any of these rights, write to ${EMAIL}. We reply within one month. You also have the right to lodge a complaint with the Portuguese data protection authority, the Comissão Nacional de Proteção de Dados (CNPD), at www.cnpd.pt, or with the authority of your own country.`,
      ] },
      { h: '9. Security', p: ['We take reasonable technical and organisational measures to protect your data. The site is served over an encrypted (HTTPS) connection. No transmission over the internet, however, is completely secure.'] },
      { h: '10. Adults only', p: ['This website is intended for adults of legal drinking age. We do not knowingly collect data from minors.'] },
      { h: '11. Changes to this policy', p: ['We may update this policy. The date of the latest version is at the top of this page.'] },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    description: 'Which cookies the Quinta da Touriga-Chã website uses and how to control them.',
    updated: 'Last updated: December 2026',
    sections: [
      { h: '1. What cookies are', p: ['Cookies are small text files that a website stores in your browser. They let the site remember choices you have made.'] },
      { h: '2. Cookies we use', p: ['This website uses a single cookie:'], ul: [
        'age_verified. First-party cookie. It remembers that you confirmed you are of legal drinking age, so we do not ask you again on each visit. It lasts one year. It is strictly necessary for the age confirmation you asked for and does not identify you or track you.',
      ] },
      { h: '3. Cookies we do not use', p: [
        'This website does not use analytics cookies, advertising cookies, social-media cookies or any tracking technology that follows you, and it does not load content from third parties that would set cookies. Fonts and images are served from the site itself.',
        'We count visits with Vercel Web Analytics, which does not use cookies or store anything on your device and works with anonymous, aggregated data. Because the only cookie is strictly necessary, we do not show a cookie banner. If we add any non-essential cookie in the future, we will ask for your consent first and update this page.',
      ] },
      { h: '4. How to control cookies', p: ['You can delete or block cookies in your browser settings. If you delete the age_verified cookie, the site will ask you to confirm your age again on your next visit. Blocking it altogether may mean the age confirmation appears on every page load.'] },
      { h: '5. More information', p: [`For questions about cookies, write to ${EMAIL}. See also our Privacy Policy.`] },
    ],
  },
  legal: {
    title: 'Legal Notice',
    description: 'Company identification, copyright and terms of use of the Quinta da Touriga-Chã website.',
    updated: 'Last updated: December 2026',
    sections: [
      { h: '1. Who we are', ul: [
        'Company: Jorge Rosas, Vinhos - Unipessoal Lda [to confirm the legal name]',
        'NIPC / tax number: 505 289 369',
        'Registered office: Apartado 17, Quinta da Touriga, Chã, 5150-909 Vila Nova de Foz Côa, Portugal',
        `Email: ${EMAIL}`,
        'Commercial registry: [registry office and registration number]',
        'Share capital: [amount]',
      ] },
      { h: '2. Purpose of this website', p: ['This is an institutional website. It presents Quinta da Touriga-Chã, its family, its wines and where to find them. It is not an online shop: no wine is sold through this website. Wines are sold through our importers and distributors.'] },
      { h: '3. Adults only and responsible drinking', p: ['This website is intended for adults of legal drinking age. Please enjoy wine in moderation. Alcohol should not be sold or served to anyone under 18, and should be avoided by pregnant women and by anyone driving.'] },
      { h: '4. Intellectual property', p: [
        'The texts, photographs, logotype, labels, graphic design and other content of this website belong to Quinta da Touriga-Chã or are used with the authorisation of their owners, and are protected by copyright and industrial property law. Photographs are credited to [photographer or source].',
        'You may share the pages through their address. Any other use, including copying, reproducing, adapting or publishing content, needs our prior written authorisation.',
      ] },
      { h: '5. Content and responsibility', p: [
        'We take care that the information on this website is accurate and up to date, but we do not guarantee that it is complete or free of errors. Awards, ratings and other information about our wines may change, and we may change the content of the site at any time without notice.',
        'This website may link to other websites. We do not control them and are not responsible for their content or privacy practices.',
      ] },
      { h: '6. Personal data and cookies', p: ['See our Privacy Policy and our Cookie Policy.'] },
      { h: '7. Applicable law and jurisdiction', p: ['This notice is governed by Portuguese law. Any dispute will be submitted to the Portuguese courts, without prejudice to the mandatory rights of consumers under the law of their country of residence.'] },
    ],
  },
}

const pt: Record<LegalSlug, LegalDoc> = {
  privacy: {
    title: 'Política de Privacidade',
    description: 'Como a Quinta da Touriga-Chã recolhe, usa e protege os dados pessoais enviados através deste site.',
    updated: 'Última atualização: dezembro de 2026',
    sections: [
      { h: '1. Quem é o responsável pelos seus dados', p: [
        'O responsável pelo tratamento dos dados pessoais tratados através deste site é a Jorge Rosas, Vinhos - Unipessoal Lda (“Quinta da Touriga-Chã”, “nós”), NIPC 505 289 369, com sede em Apartado 17, Quinta da Touriga, Chã, 5150-909 Vila Nova de Foz Côa, Portugal.',
        `Para qualquer questão sobre os seus dados pessoais, escreva para ${EMAIL}.`,
      ] },
      { h: '2. Que dados recolhemos', p: ['Recolhemos apenas o que decidir enviar-nos e o que é necessário para o funcionamento do site:'], ul: [
        'Formulário de contacto: nome, endereço de email, país e mensagem. O formulário abre o seu próprio programa de email com a mensagem pronta a enviar, pelo que nada chega até nós se não a enviar.',
        'Correspondência por email: os dados que incluir nas mensagens que nos enviar e as nossas respostas.',
        'Dados técnicos: como a maioria dos sites, o fornecedor de alojamento regista dados técnicos quando uma página é pedida (endereço IP, data e hora, navegador e página pedida), para segurança e bom funcionamento do site.',
        'Confirmação de idade: um cookie que regista que confirmou ter idade legal para consumir álcool (ver a Política de Cookies). Não o identifica.',
        'Estatísticas de visitas: usamos o Vercel Web Analytics para contar visitas e ver que páginas são lidas, de que países e em que dispositivos. Não usa cookies nem o segue entre sites nem o identifica; trabalha com dados anónimos e agregados.',
      ] },
      { h: '3. Para que usamos e com que fundamento legal', ul: [
        'Para responder às suas questões e pedidos, incluindo visitas à quinta e contactos de importadores e distribuidores. Fundamento: diligências pré-contratuais a seu pedido e o nosso interesse legítimo em responder a quem nos escreve (artigo 6.º, n.º 1, alíneas b) e f), do RGPD).',
        'Para manter o site seguro e a funcionar, e para perceber de forma agregada como é usado, a fim de o melhorar. Fundamento: o nosso interesse legítimo (artigo 6.º, n.º 1, alínea f), do RGPD).',
        'Para cumprir obrigações legais, quando aplicáveis (artigo 6.º, n.º 1, alínea c), do RGPD).',
      ], p: ['Não tomamos decisões automatizadas nem fazemos definição de perfis, e não vendemos os seus dados.'] },
      { h: '4. Durante quanto tempo os conservamos', p: [
        'Conservamos as mensagens e os dados nelas contidos pelo tempo necessário para lhe responder e, se daí resultar uma relação comercial, enquanto ela durar e a lei o exigir. Se não resultar, eliminamo-los [até 24 meses] após o último contacto. Os dados técnicos guardados pelo fornecedor de alojamento são eliminados de acordo com os prazos que este aplica.',
      ] },
      { h: '5. Quem recebe os seus dados', p: ['Só partilhamos dados com prestadores de serviços que trabalham por nossa conta e segundo as nossas instruções, e com autoridades quando a lei o exigir:'], ul: [
        'O fornecedor de alojamento do site (Vercel Inc., Estados Unidos).',
        'O fornecedor de email que usamos para receber as suas mensagens (Google Ireland Limited / Google LLC).',
      ] },
      { h: '6. Transferências para fora da União Europeia', p: [
        'Alguns destes fornecedores estão sediados, ou podem tratar dados, nos Estados Unidos. Essas transferências baseiam-se na decisão de adequação da Comissão Europeia para empresas certificadas no Quadro de Privacidade de Dados UE–EUA ou, quando esta não se aplique, nas Cláusulas Contratuais-Tipo.',
      ] },
      { h: '7. Os seus direitos', p: ['Nos termos do RGPD, tem direito a:'], ul: [
        'aceder aos dados que temos sobre si;', 'retificar dados inexatos;', 'apagar os seus dados, nos casos previstos na lei;', 'limitar o tratamento ou opor-se a ele;', 'receber os seus dados num formato comum (portabilidade);', 'retirar a qualquer momento um consentimento que tenha dado, sem afetar o que foi feito antes.',
      ] },
      { h: '8. Como exercer os direitos e reclamar', p: [
        `Para exercer qualquer destes direitos, escreva para ${EMAIL}. Respondemos no prazo de um mês. Tem também o direito de apresentar reclamação à Comissão Nacional de Proteção de Dados (CNPD), em www.cnpd.pt, ou à autoridade do seu país.`,
      ] },
      { h: '9. Segurança', p: ['Adotamos medidas técnicas e organizativas razoáveis para proteger os seus dados. O site é servido por ligação cifrada (HTTPS). Nenhuma transmissão pela internet é, contudo, totalmente segura.'] },
      { h: '10. Só para adultos', p: ['Este site destina-se a adultos com idade legal para consumir álcool. Não recolhemos conscientemente dados de menores.'] },
      { h: '11. Alterações a esta política', p: ['Podemos atualizar esta política. A data da versão mais recente está no topo desta página.'] },
    ],
  },
  cookies: {
    title: 'Política de Cookies',
    description: 'Que cookies usa o site da Quinta da Touriga-Chã e como os controlar.',
    updated: 'Última atualização: dezembro de 2026',
    sections: [
      { h: '1. O que são cookies', p: ['Os cookies são pequenos ficheiros de texto que um site guarda no seu navegador. Permitem que o site se lembre de escolhas que fez.'] },
      { h: '2. Cookies que usamos', p: ['Este site usa um único cookie:'], ul: [
        'age_verified. Cookie próprio. Regista que confirmou ter idade legal para consumir álcool, para não lhe perguntarmos de novo em cada visita. Dura um ano. É estritamente necessário para a confirmação de idade que lhe é pedida e não o identifica nem o acompanha.',
      ] },
      { h: '3. Cookies que não usamos', p: [
        'Este site não usa cookies de análise, de publicidade, de redes sociais nem qualquer tecnologia de rastreio que o acompanhe, e não carrega conteúdos de terceiros que coloquem cookies. As fontes e as imagens são servidas pelo próprio site.',
        'Contamos as visitas com o Vercel Web Analytics, que não usa cookies nem guarda nada no seu dispositivo e trabalha com dados anónimos e agregados. Como o único cookie é estritamente necessário, não mostramos um banner de cookies. Se no futuro acrescentarmos qualquer cookie não essencial, pediremos primeiro o seu consentimento e atualizaremos esta página.',
      ] },
      { h: '4. Como controlar os cookies', p: ['Pode apagar ou bloquear cookies nas definições do seu navegador. Se apagar o cookie age_verified, o site pedirá de novo a confirmação de idade na próxima visita. Se o bloquear por completo, a confirmação de idade pode aparecer em cada página.'] },
      { h: '5. Mais informação', p: [`Para questões sobre cookies, escreva para ${EMAIL}. Veja também a nossa Política de Privacidade.`] },
    ],
  },
  legal: {
    title: 'Aviso Legal',
    description: 'Identificação da empresa, direitos de autor e condições de utilização do site da Quinta da Touriga-Chã.',
    updated: 'Última atualização: dezembro de 2026',
    sections: [
      { h: '1. Quem somos', ul: [
        'Empresa: Jorge Rosas, Vinhos - Unipessoal Lda [confirmar a denominação legal]',
        'NIPC / NIF: 505 289 369',
        'Sede: Apartado 17, Quinta da Touriga, Chã, 5150-909 Vila Nova de Foz Côa, Portugal',
        `Email: ${EMAIL}`,
        'Registo comercial: [conservatória e número de matrícula]',
        'Capital social: [montante]',
      ] },
      { h: '2. Finalidade deste site', p: ['Este é um site institucional. Apresenta a Quinta da Touriga-Chã, a sua família, os seus vinhos e onde os encontrar. Não é uma loja online: não se vende vinho através deste site. Os vinhos são vendidos através dos nossos importadores e distribuidores.'] },
      { h: '3. Só para adultos e consumo responsável', p: ['Este site destina-se a adultos com idade legal para consumir álcool. Beba com moderação. As bebidas alcoólicas não devem ser vendidas ou servidas a menores de 18 anos, e devem ser evitadas por grávidas e por quem conduz.'] },
      { h: '4. Propriedade intelectual', p: [
        'Os textos, fotografias, logótipo, rótulos, design gráfico e restantes conteúdos deste site pertencem à Quinta da Touriga-Chã ou são usados com autorização dos seus titulares, e estão protegidos pela lei do direito de autor e da propriedade industrial. As fotografias são da autoria de [fotógrafo ou fonte].',
        'Pode partilhar as páginas através do seu endereço. Qualquer outra utilização, incluindo copiar, reproduzir, adaptar ou publicar conteúdos, exige a nossa autorização prévia e por escrito.',
      ] },
      { h: '5. Conteúdos e responsabilidade', p: [
        'Cuidamos de que a informação deste site seja correta e atual, mas não garantimos que esteja completa ou livre de erros. Os prémios, classificações e outra informação sobre os nossos vinhos podem mudar, e podemos alterar o conteúdo do site a qualquer momento sem aviso.',
        'Este site pode ter ligações para outros sites. Não os controlamos nem somos responsáveis pelo seu conteúdo ou pelas suas práticas de privacidade.',
      ] },
      { h: '6. Dados pessoais e cookies', p: ['Veja a nossa Política de Privacidade e a nossa Política de Cookies.'] },
      { h: '7. Lei aplicável e foro', p: ['Este aviso rege-se pela lei portuguesa. Qualquer litígio será submetido aos tribunais portugueses, sem prejuízo dos direitos imperativos dos consumidores ao abrigo da lei do seu país de residência.'] },
    ],
  },
}

const fr: Record<LegalSlug, LegalDoc> = {
  privacy: {
    title: 'Politique de confidentialité',
    description: 'Comment la Quinta da Touriga-Chã collecte, utilise et protège les données personnelles envoyées via ce site.',
    updated: 'Dernière mise à jour : décembre 2026',
    sections: [
      { h: '1. Qui est responsable de vos données', p: [
        'Le responsable du traitement des données personnelles traitées via ce site est Jorge Rosas, Vinhos - Unipessoal Lda (« Quinta da Touriga-Chã », « nous »), NIPC 505 289 369, dont le siège est situé Apartado 17, Quinta da Touriga, Chã, 5150-909 Vila Nova de Foz Côa, Portugal.',
        `Pour toute question relative à vos données personnelles, écrivez à ${EMAIL}.`,
      ] },
      { h: '2. Les données que nous collectons', p: ['Nous ne collectons que ce que vous choisissez de nous envoyer et ce qui est nécessaire au fonctionnement du site :'], ul: [
        'Formulaire de contact : votre nom, votre adresse e-mail, votre pays et votre message. Le formulaire ouvre votre propre logiciel de messagerie avec le message prêt à être envoyé ; rien ne nous parvient si vous ne l’envoyez pas.',
        'Correspondance par e-mail : les données figurant dans les messages que vous nous envoyez, et nos réponses.',
        'Données techniques : comme la plupart des sites, notre hébergeur enregistre des données techniques lors de la demande d’une page (adresse IP, date et heure, navigateur et page demandée), pour la sécurité et le bon fonctionnement du site.',
        'Confirmation de l’âge : un cookie qui enregistre que vous avez confirmé avoir l’âge légal pour consommer de l’alcool (voir la Politique de cookies). Il ne vous identifie pas.',
        'Statistiques de visite : nous utilisons Vercel Web Analytics pour compter les visites et voir quelles pages sont lues, depuis quels pays et sur quels appareils. Il n’utilise pas de cookies, ne vous suit pas d’un site à l’autre et ne vous identifie pas ; il travaille avec des données anonymes et agrégées.',
      ] },
      { h: '3. Pourquoi nous les utilisons et sur quelle base légale', ul: [
        'Pour répondre à vos questions et demandes, y compris les visites du domaine et les demandes d’importateurs et de distributeurs. Base légale : mesures précontractuelles prises à votre demande et notre intérêt légitime à répondre à ceux qui nous écrivent (article 6, paragraphe 1, points b) et f), du RGPD).',
        'Pour assurer la sécurité et le fonctionnement du site, et comprendre de façon agrégée comment il est utilisé afin de l’améliorer. Base légale : notre intérêt légitime (article 6, paragraphe 1, point f), du RGPD).',
        'Pour respecter des obligations légales, lorsqu’elles s’appliquent (article 6, paragraphe 1, point c), du RGPD).',
      ], p: ['Nous ne prenons aucune décision automatisée, ne faisons pas de profilage et ne vendons pas vos données.'] },
      { h: '4. Combien de temps nous les conservons', p: [
        'Nous conservons les messages et les données qu’ils contiennent le temps nécessaire pour vous répondre et, si une relation commerciale s’ensuit, aussi longtemps qu’elle dure et que la loi l’exige. Dans le cas contraire, nous les supprimons [au plus tard 24 mois] après le dernier contact. Les données techniques conservées par l’hébergeur sont supprimées selon ses propres délais.',
      ] },
      { h: '5. Qui reçoit vos données', p: ['Nous ne partageons des données qu’avec des prestataires qui travaillent pour notre compte et selon nos instructions, et avec les autorités lorsque la loi l’exige :'], ul: [
        'L’hébergeur du site (Vercel Inc., États-Unis).',
        'Le fournisseur de messagerie que nous utilisons pour recevoir vos messages (Google Ireland Limited / Google LLC).',
      ] },
      { h: '6. Transferts hors de l’Union européenne', p: [
        'Certains de ces prestataires sont établis, ou peuvent traiter des données, aux États-Unis. Ces transferts reposent sur la décision d’adéquation de la Commission européenne pour les entreprises certifiées au titre du Cadre de protection des données UE–États-Unis ou, à défaut, sur les clauses contractuelles types.',
      ] },
      { h: '7. Vos droits', p: ['En vertu du RGPD, vous avez le droit de :'], ul: [
        'accéder aux données que nous détenons à votre sujet ;', 'faire rectifier les données inexactes ;', 'faire effacer vos données, dans les cas prévus par la loi ;', 'demander la limitation du traitement ou vous y opposer ;', 'recevoir vos données dans un format courant (portabilité) ;', 'retirer à tout moment un consentement donné, sans affecter ce qui a été fait avant.',
      ] },
      { h: '8. Comment exercer vos droits et déposer une réclamation', p: [
        `Pour exercer l’un de ces droits, écrivez à ${EMAIL}. Nous répondons dans un délai d’un mois. Vous avez aussi le droit d’introduire une réclamation auprès de l’autorité portugaise de protection des données, la Comissão Nacional de Proteção de Dados (CNPD), sur www.cnpd.pt, ou auprès de l’autorité de votre pays (en France, la CNIL).`,
      ] },
      { h: '9. Sécurité', p: ['Nous prenons des mesures techniques et organisationnelles raisonnables pour protéger vos données. Le site est servi par une connexion chiffrée (HTTPS). Aucune transmission par internet n’est toutefois totalement sûre.'] },
      { h: '10. Réservé aux adultes', p: ['Ce site s’adresse aux adultes ayant l’âge légal pour consommer de l’alcool. Nous ne collectons pas sciemment de données de mineurs.'] },
      { h: '11. Modifications de cette politique', p: ['Nous pouvons mettre à jour cette politique. La date de la dernière version figure en haut de cette page.'] },
    ],
  },
  cookies: {
    title: 'Politique de cookies',
    description: 'Les cookies utilisés par le site de la Quinta da Touriga-Chã et comment les contrôler.',
    updated: 'Dernière mise à jour : décembre 2026',
    sections: [
      { h: '1. Ce que sont les cookies', p: ['Les cookies sont de petits fichiers texte qu’un site enregistre dans votre navigateur. Ils permettent au site de se souvenir de choix que vous avez faits.'] },
      { h: '2. Les cookies que nous utilisons', p: ['Ce site utilise un seul cookie :'], ul: [
        'age_verified. Cookie propre au site. Il enregistre que vous avez confirmé avoir l’âge légal pour consommer de l’alcool, afin de ne pas vous le redemander à chaque visite. Il dure un an. Il est strictement nécessaire à la confirmation d’âge qui vous est demandée et ne vous identifie ni ne vous suit.',
      ] },
      { h: '3. Les cookies que nous n’utilisons pas', p: [
        'Ce site n’utilise ni cookies d’analyse, ni cookies publicitaires, ni cookies de réseaux sociaux, ni aucune technologie de suivi qui vous suive, et ne charge pas de contenus de tiers qui déposeraient des cookies. Les polices et les images sont servies par le site lui-même.',
        'Nous comptons les visites avec Vercel Web Analytics, qui n’utilise pas de cookies, n’enregistre rien sur votre appareil et travaille avec des données anonymes et agrégées. Le seul cookie étant strictement nécessaire, nous n’affichons pas de bandeau de cookies. Si nous ajoutons à l’avenir un cookie non essentiel, nous demanderons d’abord votre consentement et mettrons cette page à jour.',
      ] },
      { h: '4. Comment contrôler les cookies', p: ['Vous pouvez supprimer ou bloquer les cookies dans les paramètres de votre navigateur. Si vous supprimez le cookie age_verified, le site vous demandera de confirmer à nouveau votre âge à votre prochaine visite. Si vous le bloquez complètement, la confirmation d’âge peut apparaître à chaque page.'] },
      { h: '5. Plus d’informations', p: [`Pour toute question sur les cookies, écrivez à ${EMAIL}. Voir aussi notre Politique de confidentialité.`] },
    ],
  },
  legal: {
    title: 'Mentions légales',
    description: 'Identification de l’entreprise, droits d’auteur et conditions d’utilisation du site de la Quinta da Touriga-Chã.',
    updated: 'Dernière mise à jour : décembre 2026',
    sections: [
      { h: '1. Qui nous sommes', ul: [
        'Société : Jorge Rosas, Vinhos - Unipessoal Lda [à confirmer : dénomination légale]',
        'NIPC / numéro fiscal : 505 289 369',
        'Siège : Apartado 17, Quinta da Touriga, Chã, 5150-909 Vila Nova de Foz Côa, Portugal',
        `E-mail : ${EMAIL}`,
        'Registre du commerce : [bureau d’enregistrement et numéro]',
        'Capital social : [montant]',
      ] },
      { h: '2. Objet de ce site', p: ['Ce site est un site institutionnel. Il présente la Quinta da Touriga-Chã, sa famille, ses vins et où les trouver. Ce n’est pas une boutique en ligne : aucun vin n’est vendu via ce site. Les vins sont vendus par nos importateurs et distributeurs.'] },
      { h: '3. Réservé aux adultes et consommation responsable', p: ['Ce site s’adresse aux adultes ayant l’âge légal pour consommer de l’alcool. L’abus d’alcool est dangereux pour la santé. À consommer avec modération. Les boissons alcoolisées ne doivent pas être vendues ni servies aux moins de 18 ans, et sont à éviter par les femmes enceintes et par toute personne qui conduit.'] },
      { h: '4. Propriété intellectuelle', p: [
        'Les textes, photographies, logotype, étiquettes, graphisme et autres contenus de ce site appartiennent à la Quinta da Touriga-Chã ou sont utilisés avec l’autorisation de leurs titulaires, et sont protégés par le droit d’auteur et la propriété industrielle. Les photographies sont de [photographe ou source].',
        'Vous pouvez partager les pages au moyen de leur adresse. Toute autre utilisation, y compris copier, reproduire, adapter ou publier des contenus, requiert notre autorisation écrite préalable.',
      ] },
      { h: '5. Contenus et responsabilité', p: [
        'Nous veillons à ce que les informations de ce site soient exactes et à jour, mais nous ne garantissons pas qu’elles soient complètes ou exemptes d’erreurs. Les récompenses, notes et autres informations sur nos vins peuvent évoluer, et nous pouvons modifier le contenu du site à tout moment sans préavis.',
        'Ce site peut contenir des liens vers d’autres sites. Nous ne les contrôlons pas et ne sommes pas responsables de leur contenu ni de leurs pratiques en matière de confidentialité.',
      ] },
      { h: '6. Données personnelles et cookies', p: ['Voir notre Politique de confidentialité et notre Politique de cookies.'] },
      { h: '7. Droit applicable et juridiction', p: ['Les présentes mentions sont régies par le droit portugais. Tout litige sera soumis aux tribunaux portugais, sans préjudice des droits impératifs des consommateurs au titre de la loi de leur pays de résidence.'] },
    ],
  },
}

export const LEGAL = { en, pt, fr }
