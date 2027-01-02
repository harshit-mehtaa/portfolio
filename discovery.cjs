const fs=require('node:fs'),path=require('node:path')
const dir=path.resolve(process.argv[2]||'docs')
const file=name=>path.join(dir,name)
const write=(name,data)=>fs.writeFileSync(file(name),data)
let page=fs.readFileSync(file('index.html'),'utf8').replace(/  <!-- discovery -->[\s\S]*?  <!-- end discovery -->\n/,'')
const film=page.match(/href="(https:\/\/youtu\.be\/[^"]+)"/)[1]
const quality='4K'
const organization={name:'Beyond the Build',description:'Software and architectural visualization studio based in India. Its founder brings 10+ years of professional industry experience'}
const services=Array.from(page.matchAll(/<h4>(.*?) <span/g),m=>m[1].replace('&amp;','&'))
const projects=[
 ['AI Project Planner','index.html#planner','Turn an English project idea into a checklist and downloadable brief. Runs locally in the browser.'],
 ['Cookbook','https://mycooklog.vercel.app/','Find recipes, adjust servings and follow cooking steps.'],
 ['Family Finance Tracker','https://expense-tracker-nine-navy-20.vercel.app/','Explore a sample family’s finances, simulate a home loan rate change and compare Indian tax regimes.'],
 ['Realistic Interactive 3D Walkthrough','walkthrough/index.html','Explore Willow Heights in Design Views or walk through the model using WebGL 2.'],
 ['4K Ray-Traced Walkthrough Video','index.html#house','Watch the Willow Heights walkthrough on YouTube.']
].map(([name,url,description])=>({name,url,description}))
projects[1].tour='index.html#cook-tour'
projects[1].screenshots=['cookbook','cook-recipe','cook-scale','cook-units','cook-phone'].map(n=>'screens/'+n+'.jpg')
projects[2].tour='index.html#tour'
projects[2].screenshots=["overview","transactions","budgets","rate","tax","import","mobile"].map(n=>'screens/'+n+'.png?v=ab51535')
projects[4].video={url:film,quality,duration:'PT5M13S',poster:'walkthrough/preview.jpg'}
const options=Array.from(page.match(/<select id="service"[^>]*>([\s\S]*?)<\/select>/)[1].matchAll(/<option>(.*?)<\/option>/g),m=>m[1])
const actions={
 planner:{url:'index.html#planner',customIdea:'#own-idea',input:'#idea',maxLength:400,submit:'#idea-form button[type=submit]',result:'#plan-result',review:'#plan-type',download:'#save-plan',useInInquiry:'#use-plan'},
 inquiry:{url:'index.html#contact',service:{selector:'#service',options},description:{selector:'#goal',maxLength:1200,required:true},targetDate:{selector:'#timeline',maxLength:70,required:false},copy:'#copy',openDraft:'#send-brief',sendsAutomatically:false}
}
write('portfolio.json',JSON.stringify({version:2,organization,services,projects,actions},null,2)+'\n')
const home='https://harshit-mehtaa.github.io/portfolio/'
const absolute=url=>new URL(url.replace(/^index\.html/,'')||'./',home).href
const tour=absolute(projects[3].url)
const image=absolute(projects[4].video.poster)
const author={'@type':'Organization','@id':home+'#organization',url:home,logo:absolute("brand/icon.png"),...organization,knowsAbout:services}
const ld={'@context':'https://schema.org','@type':'WebSite',name:organization.name,url:home,mainEntity:author,hasPart:projects.map(({name,url,description,video})=>({'@type':video?'VideoObject':'CreativeWork',name,url:video?film:absolute(url),description,...(video?{embedUrl:film.replace('youtu.be/','www.youtube.com/embed/'),thumbnailUrl:image,duration:video.duration}:{})}))}
function metadata(html,url){
 const title=html.match(/<title>(.*?)<\/title>/)[1]
 const description=html.match(/<meta name="description" content="([^"]+)"/)[1]
 const og={type:'website',url,title,description,image,'image:width':1344,'image:height':756,'image:alt':'Willow Heights living room, bedroom and bathrooms',site_name:organization.name}
 return ['  <link rel="canonical" href="'+url+'">','  <meta name="twitter:card" content="summary_large_image">',...Object.entries(og).map(([key,value])=>'  <meta property="og:'+key+'" content="'+value+'">')].join('\n')
}
const walk=fs.readFileSync(file(projects[3].url),'utf8').replace(/  <!-- discovery -->[\s\S]*?  <!-- end discovery -->\n/,'')
const work={'@context':'https://schema.org','@type':'CreativeWork',name:'Willow Heights interactive 3D home tour',url:tour,image,creator:author,inLanguage:'en'}
write(projects[3].url,walk.replace('</head>', ['  <!-- discovery -->',metadata(walk,tour),'  <script type="application/ld+json">'+JSON.stringify(work)+'</script>','  <!-- end discovery -->','</head>'].join('\n')))
write('sitemap.xml',['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',...[home,tour].map(url=>'  <url><loc>'+url+'</loc></url>'),'</urlset>',''].join('\n'))
const block=['  <!-- discovery -->',metadata(page,home),'  <link rel="alternate" type="application/json" href="portfolio.json" title="Portfolio catalog">','  <link rel="alternate" type="text/plain" href="llms.txt" title="Portfolio guide">','  <script type="application/ld+json">'+JSON.stringify(ld)+'</script>','  <!-- end discovery -->'].join('\n')
page=page.replace('</head>',block+'\n</head>').replace('<form id="idea-form">','<form id="idea-form" aria-label="Suggest a project scope">')
write('index.html',page)
write('llms.txt',[
 '# '+organization.name,'', '> '+organization.description+'. '+services.join(', ')+'.','',
 '## Portfolio','', '- [Structured catalog](portfolio.json): Project links, media and browser controls. Resolve relative paths from this file.',
 '- [Services](index.html#services)', '- [About](index.html#about)',...projects.map(p=>'- ['+p.name+']('+p.url+'): '+p.description),
 '- [Cookbook screenshot tour](index.html#cook-tour)',
 '- [Family Finance Tracker screenshot tour](index.html#tour)',
 '- [Watch Willow Heights on YouTube]('+film+'): '+quality+', 5 min 13 sec.','',
 '## Plan a project','',
 'Open the planner in a browser with JavaScript. Choose My idea, enter up to 400 characters in English and select Suggest a scope. Review the project type and checklist. Download the brief or choose Use in inquiry.','',
 '## Contact','',
 '- [Project inquiry](index.html#contact): Choose a service, describe the project and optionally add a target date. Copy brief copies locally. Open email draft opens the visitor’s mail app for review. The website does not send inquiries.',
 ''
].join('\n'))
