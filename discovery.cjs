const fs=require('node:fs'),path=require('node:path')
const dir=path.resolve(process.argv[2]||'docs')
const file=name=>path.join(dir,name)
const write=(name,data)=>fs.writeFileSync(file(name),data)
let page=fs.readFileSync(file('index.html'),'utf8').replace(/  <!-- discovery -->[\s\S]*?  <!-- end discovery -->\n/,'')
const film=page.match(/<video [^>]*src="([^"]+)"/)[1]
const quality=film.endsWith('film-4k.mp4')?'4K':'720p preview of the 4K film'
const person={name:'Harshit Mehta',jobTitle:'AI-Focused Full-Stack Developer',sameAs:[page.match(/href="(https:\/\/www.linkedin.com[^"]+)"/)[1]]}
const services=Array.from(page.matchAll(/<h4>(.*?) <span/g),m=>m[1].replace('&amp;','&'))
const projects=[
 ['AI Project Planner','index.html#planner','Turn an English project idea into a checklist and downloadable brief. Runs locally in the browser.'],
 ['Cookbook','https://mycooklog.vercel.app/','Find recipes, adjust servings and follow cooking steps.'],
 ['Family Finance Tracker','https://expense-tracker-nine-navy-20.vercel.app/','Explore fictional household finances in a read-only demo as an admin or a member.'],
 ['Realistic Interactive 3D Walkthrough','walkthrough/index.html','Explore Willow Heights in Design Views or walk through the model using WebGL 2.'],
 ['4K Ray-Traced Walkthrough Video','index.html#house','Watch the silent Willow Heights film. This edition includes the '+quality+'.']
].map(([name,url,description])=>({name,url,description}))
projects[1].tour='index.html#cook-tour'
projects[1].screenshots=['cookbook','cook-recipe','cook-scale','cook-units','cook-phone'].map(n=>'screens/'+n+'.jpg')
projects[2].tour='index.html#tour'
projects[2].screenshots=['overview','import','transactions','budgets','mobile'].map(n=>'screens/'+n+'.png')
projects[4].video={url:film,quality,duration:'PT5M13S',poster:'walkthrough/preview.jpg'}
const options=Array.from(page.match(/<select id="service"[^>]*>([\s\S]*?)<\/select>/)[1].matchAll(/<option>(.*?)<\/option>/g),m=>m[1])
const actions={
 planner:{url:'index.html#planner',customIdea:'#own-idea',input:'#idea',maxLength:400,submit:'#idea-form button[type=submit]',result:'#plan-result',review:'#plan-type',download:'#save-plan',useInInquiry:'#use-plan'},
 inquiry:{url:'index.html#contact',service:{selector:'#service',options},description:{selector:'#goal',maxLength:1200,required:true},targetDate:{selector:'#timeline',maxLength:70,required:false},copy:'#copy',openDraft:'#send-brief',sendsAutomatically:false}
}
write('portfolio.json',JSON.stringify({version:1,person,services,projects,actions},null,2)+'\n')
const ld={'@context':'https://schema.org','@type':'ProfilePage',name:'Harshit Mehta | Portfolio',mainEntity:{'@type':'Person',...person,knowsAbout:services},hasPart:projects.map(({name,url,description,video})=>({'@type':video?'VideoObject':'CreativeWork',name,url,description,...(video?{contentUrl:film,thumbnailUrl:video.poster,duration:video.duration}:{})}))}
const block=['  <!-- discovery -->','  <link rel="alternate" type="application/json" href="portfolio.json" title="Portfolio catalog">','  <link rel="alternate" type="text/plain" href="llms.txt" title="Portfolio guide">','  <script type="application/ld+json">'+JSON.stringify(ld)+'</script>','  <!-- end discovery -->'].join('\n')
page=page.replace('</head>',block+'\n</head>').replace('<form id="idea-form">','<form id="idea-form" aria-label="Suggest a project scope">')
write('index.html',page)
write('llms.txt',[
 '# Harshit Mehta','', '> '+person.jobTitle+'. '+services.join(', ')+'.','',
 '## Portfolio','', '- [Structured catalog](portfolio.json): Project links, media and browser controls. Resolve relative paths from this file.',
 '- [Services](index.html#services)', '- [About](index.html#about)',...projects.map(p=>'- ['+p.name+']('+p.url+'): '+p.description),
 '- [Cookbook screenshot tour](index.html#cook-tour)',
 '- [Family Finance Tracker screenshot tour](index.html#tour)',
 '- [Film file]('+film+'): '+quality+', 5 min 13 sec.','',
 '## Plan a project','',
 'Open the planner in a browser with JavaScript. Choose My idea, enter up to 400 characters in English and select Suggest a scope. Review the project type and checklist. Download the brief or choose Use in inquiry.','',
 '## Contact','',
 '- [Project inquiry](index.html#contact): Choose a service, describe the project and optionally add a target date. Copy brief copies locally. Open email draft opens the visitor’s mail app for review. The website does not send inquiries.',
 '- [LinkedIn]('+person.sameAs[0]+')',''
].join('\n'))
