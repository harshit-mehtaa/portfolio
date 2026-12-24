// Local, example-based classifier. Keep the labeled examples beside the scope
// suggestions so a new project type can be added without a training service.
const ProjectPlanner = (() => {
  const app = 'Web app or dashboard'
  const ai = 'AI tool or automation'
  const types = {
    general: {
      title: 'Choose a direction',
      service: 'Let’s discuss',
      scope: ['Map the current process', 'Sketch the most important user journey', 'Test a small prototype with one user'],
      question: 'Who needs this, and what should be easier for them?'
    },
    reporting: {
      title: 'Reporting dashboard', service: app,
      samples: [
        'track expenses', 'personal finance and expenses', 'reports and dashboards',
        'compare revenue and sales across stores', 'build a metrics dashboard with charts',
        'monthly expense tracker and spending trends', 'combine excel sheets into one report',
        'visualize data and filter performance by location', 'compare branch profits and costs',
        'weekly reporting for management', 'analytics dashboard for sales and orders',
        'track household budgets and investments', 'replace spreadsheets with live KPIs',
        'upload CSV files and plot graphs', 'summarize daily business numbers'
      ],
      scope: ['Connect one data source', 'Show key metrics with date filters', 'Compare trends across groups', 'Export a filtered report'],
      question: 'Which number should someone see first, and where does it come from?'
    },
    operations: {
      title: 'Operations tracker', service: app,
      samples: [
        'CRM platform', 'sales CRM for customer relationships', 'inventory tracking',
        'track inventory levels across warehouses', 'alert when stock runs low',
        'manage customer orders from dispatch to delivery', 'employee tasks and status updates',
        'assign jobs and monitor progress', 'internal approvals workflow with user permissions',
        'manage leads and follow up in a CRM', 'keep track of shipments and suppliers',
        'portal for staff to update records', 'track project deadlines and assignments',
        'manage stock across shops', 'replace manual tracking of orders'
      ],
      scope: ['Create a shared list of records', 'Assign owners and update status', 'Flag items that need attention', 'Record a history of changes'],
      question: 'Which change should trigger an alert, and who should receive it?'
    },
    booking: {
      title: 'Booking system', service: app,
      samples: [
        'booking website', 'book appointments', 'online reservations',
        'restaurant website with online booking', 'gym class registration', 'schedule gym sessions',
        'let customers book appointments online', 'reserve time slots at a salon',
        'schedule classes for a fitness studio', 'calendar showing available dates',
        'send appointment reminders to patients', 'hotel reservation platform',
        'manage bookings and cancellations', 'allow people to reschedule meetings',
        'sell tickets for events', 'sign up for workshops', 'reserve tables at a restaurant',
        'prevent double booking of rooms', 'appointment scheduler for a barber'
      ],
      scope: ['Show available dates and times', 'Reserve a slot and prevent conflicts', 'Send a booking confirmation', 'Handle cancellations and rescheduling'],
      question: 'How many people can book the same slot?'
    },
    commerce: {
      title: 'Online storefront', service: app,
      samples: [
        'ecommerce website', 'ecommerce platform', 'online shopping',
        'sell products online', 'ecommerce shop with a shopping cart',
        'let shoppers browse a product catalog', 'build an online store for handmade goods',
        'process checkout payments', 'accept online orders for a bakery',
        'buy clothes from a website', 'add items to a basket and pay',
        'marketplace for sellers and buyers', 'sell digital downloads',
        'e commerce store with shipping options', 'sell furniture through my shop'
      ],
      scope: ['Build a searchable product catalog', 'Let shoppers review their cart', 'Connect a hosted checkout', 'Send an order confirmation'],
      question: 'What do you sell, and how does the buyer receive it?'
    },
    website: {
      title: 'Business website', service: app,
      samples: [
        'business website', 'create a portfolio website for a designer', 'landing page for a new product',
        'showcase projects and testimonials', 'site to attract new clients',
        'company website with a contact form', 'publish blog posts and articles',
        'restaurant website with a menu', 'marketing site to capture leads',
        'redesign our homepage', 'display services and pricing', 'personal portfolio for photography',
        'launch a responsive website for my business'
      ],
      scope: ['Design a responsive landing page', 'Showcase services and examples', 'Add a clear inquiry form', 'Create an editable news section'],
      question: 'What should a visitor do after reading the first page?'
    },
    library: {
      title: 'Searchable collection', service: app,
      samples: [
        'family cookbook', 'recipe book for my family', 'share recipes online',
        'filter recipes by ingredients', 'personal collection of recipes', 'digital cookbook',
        'catalog of searchable resources', 'build a shared resource library',
        'organize a collection by tags', 'save favorites in a personal library',
        'browse a library by category', 'searchable directory of resources'
      ],
      scope: ['Design a page for each item', 'Browse and filter by category', 'Search by name or keyword', 'Save favorites to a profile'],
      question: 'What information should someone be able to search or filter by?'
    },
    planning: {
      title: 'AI brief builder', service: ai,
      samples: [
        'AI project planner', 'create a project brief from ideas', 'turn client requests into a scope',
        'suggest features from requirements', 'plan my project', 'generate a proposal outline',
        'client intake questionnaire with recommendations', 'scope recommendations for potential clients',
        'analyze a client brief', 'draft project specifications', 'requirements planner'
      ],
      scope: ['Define project types with examples', 'Match requests to a starting checklist', 'Let clients revise and export the brief', 'Pass approved details to an inquiry form'],
      question: 'What kinds of projects should the planner recognize?'
    },
    assistant: {
      title: 'AI knowledge assistant', service: ai,
      samples: [
        'ask questions about a document', 'employee handbook search', 'website chatbot', 'chatbot for visitors', 'AI virtual assistant',
        'chatbot to answer customer support questions', 'AI assistant for our help desk',
        'search company documents using natural language', 'answer questions based on policy PDFs',
        'chat with our documentation and cite sources', 'handle frequently asked questions automatically',
        'help employees find answers in the handbook', 'customer service bot for our website',
        'AI search across internal manuals', 'respond to FAQs about products',
        'conversational assistant using our knowledge base', 'reply to customer queries from support articles'
      ],
      scope: ['Index a set of approved documents', 'Answer questions with source links', 'Hand unanswered questions to a person', 'Test replies against known answers'],
      question: 'Which documents can the assistant use as trusted sources?'
    },
    extraction: {
      title: 'Document processing', service: ai,
      samples: [
        'invoice extraction', 'receipt scanning',
        'extract amounts and dates from invoices', 'read receipts and enter totals in a spreadsheet',
        'convert scanned forms into structured data', 'pull fields from PDF files',
        'automate invoice data entry', 'OCR for bills and receipts',
        'parse purchase orders and export CSV', 'extract text from images',
        'capture customer details from forms', 'convert PDFs to Excel',
        'identify supplier names and totals in documents', 'collect line items from scans'
      ],
      scope: ['Import a sample document format', 'Extract selected fields into a table', 'Flag uncertain values for review', 'Export reviewed rows to CSV'],
      question: 'Which fields need to be extracted and checked?'
    },
    summaries: {
      title: 'AI summarization tool', service: ai,
      samples: [
        'summarize PDF files', 'summaries of PDF reports', 'summarize meeting notes', 'summarize long documents', 'turn meeting transcripts into action items',
        'recap important points from calls', 'extract decisions from a conversation',
        'create summaries of articles', 'summarise lengthy emails', 'summarize customer calls',
        'meeting minutes and tasks', 'write a summary of PDF documents',
        'generate a short digest of messages', 'condense a transcript into highlights'
      ],
      scope: ['Accept pasted text or a transcript', 'Summarize key points in a consistent format', 'Link each point to the original text', 'Let reviewers edit and export the result'],
      question: 'Which details must every summary include?'
    },
    routing: {
      title: 'AI request triage', service: ai,
      samples: [
        'email triage', 'classify tickets',
        'automatically classify support tickets', 'route emails to the right department',
        'sort incoming requests by topic', 'prioritize urgent customer complaints',
        'categorize messages and assign them to agents', 'tag feedback by sentiment',
        'classify leads and inquiries', 'group reviews by topic',
        'detect intent and route enquiries', 'automate inbox sorting',
        'triage incoming help desk tickets', 'identify spam and label emails'
      ],
      scope: ['Define categories from past examples', 'Suggest a label for each request', 'Send uncertain matches to a reviewer', 'Measure errors on unseen requests'],
      question: 'Which categories should the system distinguish?'
    },
    tour: {
      title: 'Interactive 3D tour', service: 'Interactive 3D walkthrough',
      samples: [
        '3D walkthrough', 'virtual tours',
        'walk through a house before renovation', 'interactive 3D apartment walkthrough',
        'explore a floor plan in a browser', 'let buyers move around a proposed home',
        'virtual tour of a property', 'navigate rooms using game controls',
        'show interior design before construction', 'immersive office tour',
        'preview a kitchen remodel', 'explore a showroom in 3D',
        'see how furniture fits the new layout', 'walk around a virtual building'
      ],
      scope: ['Model the key spaces from a floor plan', 'Add browser navigation and viewpoints', 'Apply representative materials and lighting', 'Review the tour on a phone'],
      question: 'Which spaces should the client explore first?'
    },
    film: {
      title: 'Architectural film', service: '4K architectural film',
      samples: [
        '4K film', 'architectural video',
        '4K ray traced film of the interior', 'render a cinematic video',
        'create a property flythrough', 'architectural animation for a house',
        'show light and reflections in a short movie', 'render a guided camera path',
        'make a promotional video for an apartment', '4K footage of the building',
        'produce a video walkthrough', 'film showing the new kitchen finishes',
        'raytracing for a real estate movie', 'cinematic fly through for an office', 'video tour of the finished home'
      ],
      scope: ['Plan a camera route and shot list', 'Preview finishes and lighting', 'Render a 4K architectural film', 'Create a short web version'],
      question: 'How long should the film be and where will it play?'
    },
    both: {
      title: 'Interactive tour and film', service: 'Walkthrough and film',
      scope: ['Prepare a shared 3D scene', 'Build an interactive browser tour', 'Render a guided 4K film', 'Create a short cut for mobile'],
      question: 'Which spaces should appear in both experiences?'
    }
  }

  // TF-IDF with binary term frequency, adjacent pairs and a small amount of
  // plural normalization. Unknown words cannot create a match.
  const stop = new Set(('ai automation automate automatically business company application software platform system solution project tool tools web app apps a an and are as at be before build by can could create do for from get have help i in into is it let like make me my need new of on or our please should so some that the their them they this to up us using want we where will with would you your').split(' '))
  // Ignore simple exclusions only for matching. The draft keeps the original request.
  function requestedText(text) {
    return text.toLowerCase().replace(/’/g, "'")
      .replace(/\bnot (only|just)\b/g, ' ')
      .replace(/\b(?:no|not|without|don't|doesn't|instead of|rather than|exclude|avoid)\b.*?(?=[,.;!?\n]|\b(?:but|only|just|instead|we need|i want)\b|$)/g, ' ')
      .replace(/\bsummari[sz](?:es|ed|ing|e)\b/g, 'summarize')
  }
  function terms(text) {
    const words = (text.toLowerCase().match(/[a-z0-9]+/g) || [])
      .filter(w => !stop.has(w) && w.length > 1)
      .map(w => w.replace(/ies$/, 'y').replace(/([^su])s$/, '$1'))
    return new Set([...words, ...words.slice(1).map((w, i) => words[i] + ' ' + w)])
  }
  const corpus = Object.entries(types).flatMap(([id, type]) =>
    (type.samples || []).map(sample => ({id, tokens:terms(requestedText(sample))})))
  const counts = new Map()
  for (const row of corpus) {
    for (const term of row.tokens) counts.set(term, (counts.get(term) || 0) + 1)
  }
  function vector(tokens) {
    const values = new Map()
    let square = 0
    for (const term of tokens) {
      if (!counts.has(term)) continue
      const weight = 1 + Math.log((1 + corpus.length) / (1 + counts.get(term)))
      values.set(term, weight)
      square += weight * weight
    }
    for (const [term, weight] of values) values.set(term, weight / Math.sqrt(square))
    return values
  }
  const rows = corpus.map(({id,tokens}) => ({id, features:vector(tokens)}))

  function classify(request) {
    const text = requestedText(request)
    const query = vector(terms(text))
    const neighbors = rows.map(({id, features}) => {
      let score = 0
      for (const [term, weight] of features) score += weight * (query.get(term) || 0)
      return {id, score}
    }).filter(row => row.score > 0).sort((a,b) => b.score - a.score)

    // Distance-weighted nearest-neighbor vote. Separate uncertainty from a
    // confident match so vague ideas get a choice instead of a forced label.
    const votes = new Map()
    for (const {id,score} of neighbors.slice(0,7)) {
      votes.set(id, (votes.get(id) || 0) + score ** 2)
    }
    const ranked = [...votes].sort((a,b) => b[1] - a[1])
    let id = ranked[0]?.[0] || 'general'
    // Require two separate deliverables. "A video walkthrough" is just one.
    const parts = text.split(/\b(?:and|also|plus|alongside|as well)\b|[+&,]/)
    const tourPart = parts.findIndex(part => /\b(interactive|virtual|playable|browser|navigate|explore|game|walkthrough|tour)\b/.test(part))
    const filmPart = parts.findIndex(part => /\b(video|film|movie|flythrough)\b/.test(part))
    if (votes.has('tour') && votes.has('film') && tourPart >= 0 && filmPart >= 0 &&
        (tourPart !== filmPart || parts.some((part, i) => i !== filmPart && /\b(walkthrough|tour)\b/.test(part)))) {
      id = 'both'
    } else if (!neighbors.length || neighbors[0].score < .19 ||
        (ranked[1] && ranked[1][1] > .78 * ranked[0][1]) ||
        (query.size === 1 && neighbors.length < 2)) {
      id = 'general'
    }
    return id
  }
  return {types, classify}
})()
if (typeof module !== 'undefined') module.exports = ProjectPlanner
