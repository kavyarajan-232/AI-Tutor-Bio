// ================= QUESTION DATABASE =================

const topics = {

Male:[
{q:"Primary male reproductive organ?",options:["Penis","Testis","Scrotum","Prostate"],ans:"Testis",exp:"Testes produce sperm and testosterone."},
{q:"Sperms are produced in?",options:["Seminiferous tubules","Epididymis","Vas deferens","Urethra"],ans:"Seminiferous tubules",exp:"Site of spermatogenesis."},
{q:"Hormone stimulating sperm production?",options:["Estrogen","FSH","Progesterone","Oxytocin"],ans:"FSH",exp:"FSH activates Sertoli cells."},
{q:"Sperm maturation occurs in?",options:["Testis","Epididymis","Prostate","Penis"],ans:"Epididymis",exp:"Sperms gain motility here."},
{q:"Testosterone produced by?",options:["Sertoli cells","Leydig cells","Germ cells","Prostate"],ans:"Leydig cells",exp:"Interstitial cells secrete testosterone."},
{q:"Scrotum function?",options:["Store sperm","Temperature control","Produce semen","Hormone storage"],ans:"Temperature control",exp:"Maintains lower temperature."},
{q:"Tube carrying sperm?",options:["Urethra","Vas deferens","Ureter","Canal"],ans:"Vas deferens",exp:"Transport pathway."},
{q:"Prostate fluid helps?",options:["Nutrition","Lubrication","Motility","Cooling"],ans:"Motility",exp:"Enhances sperm movement."},
{q:"Semen contains?",options:["Only sperm","Only fluid","Sperm + secretions","Blood"],ans:"Sperm + secretions",exp:"Mixture of gland fluids."},
{q:"Male copulatory organ?",options:["Scrotum","Penis","Testis","Epididymis"],ans:"Penis",exp:"Transfers semen."}
],

Female:[
{q:"Female gonads?",options:["Uterus","Ovary","Cervix","Tube"],ans:"Ovary",exp:"Produces ova."},
{q:"Fertilization site?",options:["Uterus","Vagina","Fallopian tube","Cervix"],ans:"Fallopian tube",exp:"Ampulla region."},
{q:"Uterus function?",options:["Produce ova","Implant embryo","Store sperm","Hormone production"],ans:"Implant embryo",exp:"Supports fetus."},
{q:"Egg release called?",options:["Menstruation","Ovulation","Fertilization","Implantation"],ans:"Ovulation",exp:"Follicle ruptures."},
{q:"Uterus opening?",options:["Ovary","Cervix","Tube","Endometrium"],ans:"Cervix",exp:"Narrow passage."},
{q:"Inner lining uterus?",options:["Myometrium","Perimetrium","Endometrium","Serosa"],ans:"Endometrium",exp:"Implantation layer."},
{q:"Female copulatory organ?",options:["Ovary","Cervix","Vagina","Uterus"],ans:"Vagina",exp:"Receives penis."},
{q:"Hormone maintaining pregnancy?",options:["Estrogen","Progesterone","FSH","LH"],ans:"Progesterone",exp:"Maintains lining."},
{q:"Cycle duration?",options:["14","21","28","35"],ans:"28",exp:"Average cycle."},
{q:"Egg released from?",options:["Uterus","Ovary","Cervix","Tube"],ans:"Ovary",exp:"Mature follicle."}
],

Gametogenesis:[
{q:"Sperm formation?",options:["Oogenesis","Spermatogenesis","Ovulation","Fertilization"],ans:"Spermatogenesis",exp:"Male gamete formation."},
{q:"Egg formation?",options:["Oogenesis","Cleavage","Implantation","Menstruation"],ans:"Oogenesis",exp:"Female gamete formation."},
{q:"Spermatogenesis begins?",options:["Birth","Puberty","Old age","Fetal stage"],ans:"Puberty",exp:"Hormonal start."},
{q:"Oogenesis begins?",options:["Birth","Puberty","Fetal stage","Old age"],ans:"Fetal stage",exp:"Before birth."},
{q:"Gametes chromosome number?",options:["Diploid","Haploid","Triploid","Double"],ans:"Haploid",exp:"Half number."},
{q:"Primary spermatocyte forms?",options:["1 sperm","2 sperm","3 sperm","4 sperm"],ans:"4 sperm",exp:"Equal division."},
{q:"Primary oocyte forms?",options:["1 ovum","2 ova","4 ova","8 ova"],ans:"1 ovum",exp:"Unequal division."},
{q:"Meiosis function?",options:["Growth","Repair","Reduce chromosome","Nutrition"],ans:"Reduce chromosome",exp:"Halves number."},
{q:"Spermiogenesis?",options:["Egg growth","Sperm maturation","Implantation","Cleavage"],ans:"Sperm maturation",exp:"Final development."},
{q:"Polar bodies role?",options:["Fertilization","Discard chromosomes","Nutrition","Movement"],ans:"Discard chromosomes",exp:"Remove extra sets."}
],

Fertilization:[
{q:"Fusion of gametes?",options:["Ovulation","Fertilization","Implantation","Cleavage"],ans:"Fertilization",exp:"Forms zygote."},
{q:"Zygote is?",options:["Haploid","Diploid","Triploid","Empty"],ans:"Diploid",exp:"Restored number."},
{q:"Implantation means?",options:["Egg release","Embryo attachment","Sperm entry","Cell death"],ans:"Embryo attachment",exp:"In uterus."},
{q:"Before implantation stage?",options:["Morula","Blastocyst","Zygote","Embryo"],ans:"Blastocyst",exp:"Implants."},
{q:"Placenta function?",options:["Digestion","Respiration","Exchange nutrients","Movement"],ans:"Exchange nutrients",exp:"Mother fetus link."},
{q:"Gestation period?",options:["3 months","6 months","9 months","12 months"],ans:"9 months",exp:"Human pregnancy."},
{q:"Umbilical cord connects?",options:["Mother uterus","Fetus placenta","Ovary uterus","Tube uterus"],ans:"Fetus placenta",exp:"Transport."},
{q:"Cleavage is?",options:["Cell division","Growth","Repair","Death"],ans:"Cell division",exp:"Rapid division."},
{q:"Morula is?",options:["Hollow ball","Solid mass","Egg cell","Tissue"],ans:"Solid mass",exp:"Early embryo."},
{q:"Implantation site?",options:["Ovary","Endometrium","Cervix","Tube"],ans:"Endometrium",exp:"Uterine lining."}
],

Health:[
{q:"Contraception prevents?",options:["Ovulation","Pregnancy","Menstruation","Hormones"],ans:"Pregnancy",exp:"Blocks fertilization."},
{q:"Barrier method?",options:["Pill","Condom","IUD","Injection"],ans:"Condom",exp:"Blocks sperm entry."},
{q:"IUD placed in?",options:["Ovary","Uterus","Vagina","Tube"],ans:"Uterus",exp:"Prevents implantation."},
{q:"Oral pills contain?",options:["Proteins","Hormones","Vitamins","Enzymes"],ans:"Hormones",exp:"Stop ovulation."},
{q:"STD transmission?",options:["Air","Water","Unprotected sex","Food"],ans:"Unprotected sex",exp:"Direct transmission."},
{q:"AIDS caused by?",options:["Bacteria","Virus HIV","Fungus","Protozoa"],ans:"Virus HIV",exp:"Immune destruction."},
{q:"Family planning helps?",options:["Population control","Digestion","Growth","Immunity"],ans:"Population control",exp:"Planned childbirth."},
{q:"Male sterilization?",options:["Tubectomy","Vasectomy","Injection","Pill"],ans:"Vasectomy",exp:"Cut vas deferens."},
{q:"Female sterilization?",options:["Vasectomy","Tubectomy","Pill","Condom"],ans:"Tubectomy",exp:"Cut oviduct."},
{q:"Reproductive health?",options:["Physical only","Mental only","Total wellbeing","Disease only"],ans:"Total wellbeing",exp:"WHO definition."}
]

};

// ================= LOGIN =================

function startTest(){
document.getElementById("loginPage").style.display="none";
document.getElementById("testPage").style.display="block";
generateInitialTest();
}

// ================= RANDOM TEST =================

let testQuestions=[];
let weakTopic="";

function generateInitialTest(){
testQuestions=[];

for(let topic in topics){
let shuffled=[...topics[topic]].sort(()=>0.5-Math.random());
testQuestions.push(...shuffled.slice(0,2).map(q=>({...q,topic})));
}

renderQuestions(testQuestions,"questionArea","test");
}

function renderQuestions(list,area,type){
let html="";
list.forEach((q,i)=>{
html+=`<div class="question">
<p>${q.q}</p>`;
q.options.forEach(op=>{
html+=`<label>
<input type="radio" name="${type+ i}" value="${op}"> ${op}
</label><br>`;
});
html+=`</div>`;
});
document.getElementById(area).innerHTML=html;
}

// ================= ANALYSIS =================

function submitTest(){
let mistakes={};
let score=0;

testQuestions.forEach((q,i)=>{
let sel=document.querySelector(`input[name="test${i}"]:checked`);
if(sel && sel.value===q.ans) score++;
else mistakes[q.topic]=(mistakes[q.topic]||0)+1;
});

weakTopic=Object.keys(mistakes).sort((a,b)=>mistakes[b]-mistakes[a])[0];

document.getElementById("testPage").style.display="none";
document.getElementById("resultPage").style.display="block";

document.getElementById("scoreText").innerText="Score: "+score+"/10";
document.getElementById("weakText").innerText="Weak Topic: "+weakTopic;
}

// ================= PRACTICE =================

function startPractice(){
document.getElementById("resultPage").style.display="none";
document.getElementById("practicePage").style.display="block";

let list=topics[weakTopic];
let html="";

list.forEach((q,i)=>{
html+=`<div class="question">
<p>${q.q}</p>`;
q.options.forEach(op=>{
html+=`<label>
<input type="radio" name="p${i}" onclick="showExp(${i},'${op}')"> ${op}
</label><br>`;
});
html+=`<p id="exp${i}"></p></div>`;
});

document.getElementById("practiceArea").innerHTML=html;
}

function showExp(i,selected){
let q=topics[weakTopic][i];
let msg = selected===q.ans ? "✅ Correct! " : "❌ Wrong. ";
msg+=q.exp;
document.getElementById("exp"+i).innerText=msg;
}
function startTest(){
    let name=document.getElementById("name").value;

    if(name===""){
        let box=document.getElementById("loginPage");
        box.classList.add("shake");

        setTimeout(()=>{
            box.classList.remove("shake");
        },500);
        return;
    }

    document.getElementById("loginPage").style.display="none";
    document.getElementById("testPage").style.display="block";
    generateInitialTest();
}