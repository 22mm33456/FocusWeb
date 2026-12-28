// ==UserScript==
// @name         FocusWeb · 网页专注
// @namespace    focusweb.local
// @version      1.1.0
// @updateURL    https://raw.githubusercontent.com/22mm33456/FocusWeb/main/FocusWeb.user.js
// @downloadURL  https://raw.githubusercontent.com/22mm33456/FocusWeb/main/FocusWeb.user.js
// @description  本地管理网站屏蔽、重定向与哔哩哔哩推荐隐藏
// @match        http://*/*
// @match        https://*/*
// @run-at       document-start
// @noframes
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addValueChangeListener
// @grant        GM_removeValueChangeListener
// @grant        GM_registerMenuCommand
// @grant        GM_getTab
// @grant        GM_saveTab
// @grant        window.onurlchange
// ==/UserScript==

(() => {
'use strict';

// Generated from https://publicsuffix.org/list/public_suffix_list.dat (2026-12-23_14-22-00_UTC)
// Mozilla Public License 2.0 https://mozilla.org/MPL/2.0/ — data only. See suffixes.mjs.
const suffixData = `
aaa @ |
aarp @ |
abb @ |
abbott @ |
abbvie @ |
abc @ |
able @ |
abogado @ |
abudhabi @ |
ac @ com drr edu feedback forms gov mil net org sch zz |
academy @ official |
accenture @ |
accountant @ |
accountants @ |
aco @ |
actor @ |
ad @ |
ads @ |
adult @ |
ae @ ac co gov mil net org sch |
aeg @ |
aero @ accident-investigation accident-prevention aerobatic aeroclub aerodrome agents air-surveillance air-traffic-control aircraft airline airport airtraffic ambulance association author ballooning broker caa cargo catering certification championship charter civilaviation club conference consultant consulting control council crew design dgca educator emergency engine engineer entertainment equipment exchange express federation flight freight fuel gliding government groundhandling group hanggliding homebuilt insurance journal journalist leasing logistics magazine maintenance marketplace media microlight modelling navigation parachuting paragliding passenger-association pilot press production recreation repbody res research rotorcraft safety scientist services show skydiving software student taxi trader trading trainer union workinggroup works |
aetna @ |
af @ com edu gov net org |
afl @ |
africa @ |
ag @ co com net nom obj org |
agakhan @ |
agency @ |
ai *airoapp *litng @ apps.devs com framer kiloapps net off org relumesite uwu |
aig @ |
airbus @ |
airforce @ |
airtel @ |
akdn @ |
al @ com edu gov mil net org |
alibaba @ |
alipay @ |
allfinanz @ |
allstate @ |
ally @ |
alsace @ |
alstom @ |
am *2na @ co com commune net org radio |
amazon @ |
americanexpress @ |
americanfamily @ |
amex @ |
amfam @ |
amica @ |
amsterdam @ |
analytics @ |
android @ |
anquan @ |
anz @ |
ao @ co ed edu gov gv it og org pb |
aol @ |
apartments @ |
app *beget *developer *hosted *loop32 *mtls.run *northflank *privatelink.snowflake *run *s.brave *snowflake *strw *upsun *zerops @ abasthan agent37 agilevibes aiven aiwebinfra apps.arraylake auth.lovable base44 blacktops botdash brainerce brave claude clerk clerkstage cloud.modelence cloudflare cloudzyro clusterz codepen codigate convex corespeed crbts csb e2b easypanel edgecompute editor-canvas-dev.weweb editor-canvas.weweb encr eu.vesence expo fastedge flutterflow foundable framer frmr frontend.encr gadget getadri github glideos hackclub hasura hostney id.replit lambforge loginline lovable luyani magicpatterns medusajs messerli meticulous-preview miren mocha modelence mysoftr mythex neolo netlify ngrok ngrok-free noop nyat on-fleek on.expo on.staging.expo onakuru ondigitalocean one9x onhercules plurabase pplx preview.csb production.weweb puter pymaia relay.evervault replit retool rigaway rocketpreview sandbox.modelence shiptoday simularbox sliplane softr spawnbase sprites staging.expo staging.weweb staticrun statikcms streamlit telebit thefusebase typedream uk up.railway us.vesence vercel vesence wal wasmer web windsurf withamp wnext zeabur |
apple *ap-north-1.r.cloud.int *ap-south-1.r.cloud.int *ap-south-2.r.cloud.int *cloud.int *eu-central-1.r.cloud.int *eu-north-1.r.cloud.int *r.cloud.int *us-central-1.r.cloud.int *us-central-2.r.cloud.int *us-east-1.r.cloud.int *us-east-2.r.cloud.int *us-west-1.r.cloud.int *us-west-2.r.cloud.int *us-west-3.r.cloud.int @ int |
aq @ |
aquarelle @ |
ar @ bet com coop edu gob gov int mil musica mutual net org seg senasa tur |
arab @ |
aramco @ |
archi @ |
army @ dns v6 |
arpa @ e164 home in-addr ip6 iris uri urn |
art @ |
arte @ |
as @ gov |
asda @ |
asia @ cloudns daemon dix |
associates @ |
at *ex.futurecms *ex.ortsinfo *futurecms *in.futurecms *kunden.ortsinfo 123webseite 12hp 2ix 4 4lima @ ac co dnshome futurehosting futuremailing gv lima-city my myspreadshop or priv sth.ac wien.funkfeuer |
athleta @ |
attorney @ |
au @ act act.edu asn catholic.edu com conf edu gov id mel.cloudlets.com myspreadshop.com net nsw nsw.edu nt nt.edu org oz qld qld.edu qld.gov sa sa.edu sa.gov tas tas.edu tas.gov vic vic.edu vic.gov wa wa.edu wa.gov |
auction @ |
audi @ |
audible @ |
audio @ |
auspost @ |
author @ |
auto @ |
autos @ |
aw @ com |
aws *airflow.af-south-1.on *airflow.ap-east-1.on *airflow.ap-northeast-1.on *airflow.ap-northeast-2.on *airflow.ap-northeast-3.on *airflow.ap-south-1.on *airflow.ap-south-2.on *airflow.ap-southeast-1.on *airflow.ap-southeast-2.on *airflow.ap-southeast-3.on *airflow.ap-southeast-4.on *airflow.ap-southeast-5.on *airflow.ap-southeast-7.on *airflow.ca-central-1.on *airflow.ca-west-1.on *airflow.eu-central-1.on *airflow.eu-central-2.on *airflow.eu-north-1.on *airflow.eu-south-1.on *airflow.eu-south-2.on *airflow.eu-west-1.on *airflow.eu-west-2.on *airflow.eu-west-3.on *airflow.il-central-1.on *airflow.me-central-1.on *airflow.me-south-1.on *airflow.sa-east-1.on *airflow.us-east-1.on *airflow.us-east-2.on *airflow.us-west-1.on *airflow.us-west-2.on *experiments.sagemaker *private.repost @ labeling.ap-northeast-1.sagemaker labeling.ap-northeast-2.sagemaker labeling.ap-south-1.sagemaker labeling.ap-southeast-1.sagemaker labeling.ap-southeast-2.sagemaker labeling.ca-central-1.sagemaker labeling.eu-central-1.sagemaker labeling.eu-west-1.sagemaker labeling.eu-west-2.sagemaker labeling.us-east-1.sagemaker labeling.us-east-2.sagemaker labeling.us-west-2.sagemaker lambda-url.af-south-1.on lambda-url.ap-east-1.on lambda-url.ap-northeast-1.on lambda-url.ap-northeast-2.on lambda-url.ap-northeast-3.on lambda-url.ap-south-1.on lambda-url.ap-southeast-1.on lambda-url.ap-southeast-2.on lambda-url.ap-southeast-3.on lambda-url.ca-central-1.on lambda-url.eu-central-1.on lambda-url.eu-north-1.on lambda-url.eu-south-1.on lambda-url.eu-west-1.on lambda-url.eu-west-2.on lambda-url.eu-west-3.on lambda-url.me-south-1.on lambda-url.sa-east-1.on lambda-url.us-east-1.on lambda-url.us-east-2.on lambda-url.us-west-1.on lambda-url.us-west-2.on notebook-fips.ca-central-1.sagemaker notebook-fips.ca-west-1.sagemaker notebook-fips.us-east-1.sagemaker notebook-fips.us-east-2.sagemaker notebook-fips.us-gov-east-1.sagemaker notebook-fips.us-gov-west-1.sagemaker notebook-fips.us-west-1.sagemaker notebook-fips.us-west-2.sagemaker notebook.af-south-1.sagemaker notebook.ap-east-1.sagemaker notebook.ap-northeast-1.sagemaker notebook.ap-northeast-2.sagemaker notebook.ap-northeast-3.sagemaker notebook.ap-south-1.sagemaker notebook.ap-south-2.sagemaker notebook.ap-southeast-1.sagemaker notebook.ap-southeast-2.sagemaker notebook.ap-southeast-3.sagemaker notebook.ap-southeast-4.sagemaker notebook.ca-central-1.sagemaker notebook.ca-west-1.sagemaker notebook.eu-central-1.sagemaker notebook.eu-central-2.sagemaker notebook.eu-north-1.sagemaker notebook.eu-south-1.sagemaker notebook.eu-south-2.sagemaker notebook.eu-west-1.sagemaker notebook.eu-west-2.sagemaker notebook.eu-west-3.sagemaker notebook.il-central-1.sagemaker notebook.me-central-1.sagemaker notebook.me-south-1.sagemaker notebook.sa-east-1.sagemaker notebook.us-east-1.sagemaker notebook.us-east-2.sagemaker notebook.us-gov-east-1.sagemaker notebook.us-gov-west-1.sagemaker notebook.us-west-1.sagemaker notebook.us-west-2.sagemaker studio-fips.us-gov-east-1.sagemaker studio-fips.us-gov-west-1.sagemaker studio.af-south-1.sagemaker studio.ap-east-1.sagemaker studio.ap-northeast-1.sagemaker studio.ap-northeast-2.sagemaker studio.ap-northeast-3.sagemaker studio.ap-south-1.sagemaker studio.ap-southeast-1.sagemaker studio.ap-southeast-2.sagemaker studio.ap-southeast-3.sagemaker studio.ca-central-1.sagemaker studio.eu-central-1.sagemaker studio.eu-central-2.sagemaker studio.eu-north-1.sagemaker studio.eu-south-1.sagemaker studio.eu-south-2.sagemaker studio.eu-west-1.sagemaker studio.eu-west-2.sagemaker studio.eu-west-3.sagemaker studio.il-central-1.sagemaker studio.me-central-1.sagemaker studio.me-south-1.sagemaker studio.sa-east-1.sagemaker studio.us-east-1.sagemaker studio.us-east-2.sagemaker studio.us-gov-east-1.sagemaker studio.us-gov-west-1.sagemaker studio.us-west-1.sagemaker studio.us-west-2.sagemaker transfer-webapp-fips.us-gov-east-1.on transfer-webapp-fips.us-gov-west-1.on transfer-webapp.af-south-1.on transfer-webapp.ap-east-1.on transfer-webapp.ap-east-2.on transfer-webapp.ap-northeast-1.on transfer-webapp.ap-northeast-2.on transfer-webapp.ap-northeast-3.on transfer-webapp.ap-south-1.on transfer-webapp.ap-south-2.on transfer-webapp.ap-southeast-1.on transfer-webapp.ap-southeast-2.on transfer-webapp.ap-southeast-3.on transfer-webapp.ap-southeast-4.on transfer-webapp.ap-southeast-5.on transfer-webapp.ap-southeast-6.on transfer-webapp.ap-southeast-7.on transfer-webapp.ca-central-1.on transfer-webapp.ca-west-1.on transfer-webapp.eu-central-1.on transfer-webapp.eu-central-2.on transfer-webapp.eu-north-1.on transfer-webapp.eu-south-1.on transfer-webapp.eu-south-2.on transfer-webapp.eu-west-1.on transfer-webapp.eu-west-2.on transfer-webapp.eu-west-3.on transfer-webapp.il-central-1.on transfer-webapp.me-central-1.on transfer-webapp.me-south-1.on transfer-webapp.mx-central-1.on transfer-webapp.sa-east-1.on transfer-webapp.us-east-1.on transfer-webapp.us-east-2.on transfer-webapp.us-gov-east-1.on transfer-webapp.us-gov-west-1.on transfer-webapp.us-west-1.on transfer-webapp.us-west-2.on |
ax @ |
axa @ |
az @ biz co com edu gov info int mil name net org pp pro |
azure @ |
ba @ com edu gov mil net org rs shop.brendly |
baby @ |
baidu @ |
banamex @ |
band @ |
bank @ |
bar @ resolve |
barcelona @ |
barclaycard @ |
barclays @ |
barefoot @ |
bargains @ |
baseball @ |
basketball @ aus nz |
bauhaus @ |
bayern @ |
bb @ biz co com edu gov info net org store tv |
bbc @ |
bbt @ |
bbva @ |
bcg @ |
bcn @ |
bd @ ac ai co com edu gov id info it mil net org sch tv |
be *transurl 123website @ ac cloud.interhostsolutions cloudns ezproxy.kuleuven my myspreadshop site.webhosting webhosting |
beats @ |
beauty @ |
beer @ |
berlin @ ddns |
best @ |
bestbuy @ |
bet @ |
bf @ gov |
bg 0 1 2 3 4 5 6 7 8 9 @ a b barsy c d e f g h i j k l m n o p q r s t u v w x y z |
bh @ com edu gov net org |
bharti @ |
bi @ co com edu or org |
bible @ |
bid @ |
bike @ |
bing @ |
bingo @ |
bio @ |
biz @ activetrail cloud-ip cloudns dscloud dyndns for-better for-more for-some for-the furry jozi mmafan myftp no-ip orx selfip webhop |
bj @ africa agro architectes assur avocats co com eco econo edu info loisirs money net org ote restaurant resto tourism univ |
black @ |
blackfriday @ |
blockbuster @ |
blog @ |
bloomberg @ |
blue @ |
bm @ com edu gov net org |
bms @ |
bmw @ |
bn @ co com edu gov net org |
bnpparibas @ |
bo @ academia agro arte blog bolivia ciencia com cooperativa democracia deporte ecologia economia edu empresa gob ia indigena industria info int medicina mil movimiento musica natural net nombre noticias org patria plurinacional politica profesional pueblo revista salud tecnologia tksat transporte tv web wiki |
boats @ |
boehringer @ |
bofa @ |
bom @ |
bond @ |
boo @ |
book @ |
booking @ |
bosch @ |
bostik @ |
boston @ |
bot *apps.grok *pages.grok @ |
boutique @ |
box @ sail |
br *nom 9guacu @ abc ac.gov ac.leg adm adv agr aju al.gov al.leg am am.gov am.leg anani ap.gov ap.leg aparecida api app arq art ato b ba.gov ba.leg barueri belem bet bhz bib bio blog bmd boavista bsb campinagrande campinas caxias ce.gov ce.leg cim cng cnt com contagem coop coz cri cuiaba curitiba def des det dev df.gov df.leg ecn eco edu emp enf eng es.gov es.leg esp etc eti far feira flog floripa fm fnd fortal fot foz fst g12 geo ggf go.gov go.leg goiania gov gru ia imb ind inf jab jampa jdf joinville jor jus leg leilao lel log londrina ma.gov ma.leg macapa maceio manaus maringa mat med mg.gov mg.leg mil morena mp ms.gov ms.leg mt.gov mt.leg mus natal net niteroi not ntr odo ong org osasco pa.gov pa.leg palmas pb.gov pb.leg pe.gov pe.leg pi.gov pi.leg poa ppg pr.gov pr.leg pro psc psi pvh qsl radio rec recife rep ribeirao rio riobranco riopreto rj.gov rj.leg rn.gov rn.leg ro.gov ro.leg rr.gov rr.leg rs.gov rs.leg salvador sampa santamaria santoandre saobernardo saogonca sc.gov sc.leg se.gov se.leg seg simplesite.com sjc slg slz social sorocaba sp.gov sp.leg srv taxi tc tche tec teo the tmp to.gov to.leg trd tur tv udi vet vix vlog wiki xyz zlg |
bradesco @ |
bridgestone @ |
broadway @ |
broker @ |
brother @ |
brussels @ |
bs @ com edu gov net org we |
bt @ com edu gov net org |
build @ frmr path shiptoday v0 windsurf |
builders @ cloudsite |
business @ co |
buy @ |
buzz @ |
bv @ |
bw @ ac agric co gov me net org shop |
by @ com gov mediatech mil of |
bz @ co com edu gov gsj mydns net org za |
bzh @ |
ca *awdev @ ab barsy bc box co gc mb myspreadshop nb nf nl no-ip ns nt nu on onid pe qc sk yk |
cab @ |
cafe @ |
cal @ |
call @ |
calvinklein @ |
cam @ |
camera @ |
camp @ at.emf |
canon @ |
capetown @ |
capital @ |
capitalone @ |
car @ |
caravan @ |
cards @ |
care @ |
career @ |
careers @ |
cars @ |
casa @ ui.nabu |
case @ sav |
cash @ |
casino @ |
cat @ |
catering @ |
catholic @ |
cba @ |
cbn @ |
cbre @ |
cc @ ccwu cleverapps cloud-ip cloudns csx ec eu fantasyleague ftpaccess game-server gu hidns instances.spawn loc localhost myphotos pvf scrapping sryze twmail uk us |
cd @ bot cc ee gov l |
center @ |
ceo @ |
cern @ |
cf @ |
cfa @ |
cfd @ |
cg @ |
ch *firenet *svc.firenet 123website 12hp 2ix 4lima @ alp1.ae.flow appengine.flow cloudns cust.cloudscale dnsking gotdns lima-city linkyard-cloud lpg.objectstorage myspreadshop objects.lpg.cloudscale objects.rma.cloudscale rma.objectstorage square7 |
chanel @ |
channel @ |
charity @ |
chase @ |
chat @ |
cheap @ |
chintai @ |
christmas @ |
chrome @ |
church @ |
ci @ ac asso co com ed edu go gouv int kz net or org us xn--aroport-bya xyz |
cipriani @ |
circle @ |
cisco @ |
citadel @ |
citi @ |
citic @ |
city @ |
ck !www *@ |
cl @ cloudns co gob gov mil |
claims @ |
cleaning @ |
click @ |
clinic @ |
clinique @ |
clothing @ |
cloud *begetcdn *hercules *host *magentosite *on-rancher *statics @ antagonist ap-southeast-2.convex apps.redo ca-central-1.convex ca.reclaim ch.trendhosting cockpit.fr-par.scw cockpit.nl-ams.scw cockpit.pl-waw.scw codara convex cs.keliweb ddl.fr-par.scw ddl.nl-ams.scw ddl.pl-waw.scw de.trendhosting dnshome dtwh.fr-par.scw dtwh.nl-ams.scw dtwh.pl-waw.scw elastic.k2 elementor emergent es-1.axarnet eu-west-1.convex eu.encoway fnc.fr-par.scw fr-par-1.baremetal.scw fr-par-2.baremetal.scw functions.fnc.fr-par.scw hostney hstgr ifr.fr-par.scw ifr.nl-ams.scw ifr.pl-waw.scw infusion-ai it1.eur.aruba.jenv-aruba it1.jenv-aruba jele jote jotelulu k8s.fr-par.scw k8s.nl-ams.scw k8s.pl-waw.scw k8s.scw kafk.fr-par.scw kafk.nl-ams.scw kafk.pl-waw.scw keliweb kuleuven laravel lb.ru-msk.k2 lb.ru-spb.k2 linkyard matlab mgdb.fr-par.scw mgdb.nl-ams.scw mgdb.pl-waw.scw nl-ams-1.baremetal.scw nodes.k8s.fr-par.scw nodes.k8s.nl-ams.scw nodes.k8s.pl-waw.scw observablehq online-server oxa primetel priv.instances.scw pub.instances.scw ravendb rdb.fr-par.scw rdb.nl-ams.scw rdb.pl-waw.scw runs.onstackit s3-website.fr-par.scw s3-website.nl-ams.scw s3-website.pl-waw.scw s3.fr-par.scw s3.k2 s3.nl-ams.scw s3.pl-waw.scw s3.ru-msk.k2 s3.ru-spb.k2 scalebook.scw scbl.fr-par.scw scbl.nl-ams.scw scbl.pl-waw.scw servebolt smartlabeling.scw tn.oxa trafficplex uk.oxa uk.primetel uk.reclaim unison-services urown us-east-1.convex us.reclaim vapor vip.jelastic voorloper website.k2 website.ru-msk.k2 website.ru-spb.k2 whm.fr-par.scw whm.nl-ams.scw zap |
club @ barsy cloudns jele |
clubmed @ |
cm @ co com gov net |
cn *airflow.cn-north-1.on.amazonwebservices.com *airflow.cn-northwest-1.on.amazonwebservices.com *cn-north-1.airflow.amazonaws.com *cn-northwest-1.airflow.amazonaws.com *compute.amazonaws.com *elb.amazonaws.com *rds.cn-north-1.amazonaws.com *rds.cn-northwest-1.amazonaws.com @ ac ah as.sh bj canva-apps canva-code cn-north-1.eb.amazonaws.com cn-northwest-1.eb.amazonaws.com com cq direct.quickconnect edu emrappui-prod.cn-north-1.amazonaws.com emrappui-prod.cn-northwest-1.amazonaws.com emrnotebooks-prod.cn-north-1.amazonaws.com emrnotebooks-prod.cn-northwest-1.amazonaws.com emrstudio-prod.cn-north-1.amazonaws.com emrstudio-prod.cn-northwest-1.amazonaws.com execute-api.cn-north-1.amazonaws.com execute-api.cn-northwest-1.amazonaws.com fj gd gov gs gx gz ha hb he hi hk hl hn jl js jx khsj ln mil mo my.canvasite myqnapcloud net nm notebook.cn-north-1.sagemaker.com notebook.cn-northwest-1.sagemaker.com nx org qh s3-accesspoint.cn-north-1.amazonaws.com s3-accesspoint.cn-northwest-1.amazonaws.com s3-accesspoint.dualstack.cn-north-1.amazonaws.com s3-accesspoint.dualstack.cn-northwest-1.amazonaws.com s3-deprecated.cn-north-1.amazonaws.com s3-object-lambda.cn-north-1.amazonaws.com s3-object-lambda.cn-northwest-1.amazonaws.com s3-website.cn-north-1.amazonaws.com s3-website.cn-northwest-1.amazonaws.com s3-website.dualstack.cn-north-1.amazonaws.com s3.cn-north-1.amazonaws.com s3.cn-northwest-1.amazonaws.com s3.dualstack.cn-north-1.amazonaws.com s3.dualstack.cn-northwest-1.amazonaws.com sc sd sh sn studio.cn-north-1.sagemaker.com studio.cn-northwest-1.sagemaker.com sx tj transfer-webapp.cn-north-1.on.amazonwebservices.com transfer-webapp.cn-northwest-1.on.amazonwebservices.com tw xj xn--55qx5d xn--io0a7i xn--od0alg xz yn zj |
co *clusters.rdpa *otap *srvrless.rdpa @ carrd com crd edu firewalledreplit gov hidns id.firewalledreplit id.repl leadpages lpages mazeusercontent mil mypi net nom org preview.xmit realtime.supabase repl storage.supabase supabase umso |
coach @ |
codes *owo @ |
coffee @ |
college @ |
cologne @ |
com *001.test.code-builder-stg.platform.salesforce *0emm *af-south-1.airflow.amazonaws *af-south-1.rds.amazonaws *aivencloud *ap-east-1.airflow.amazonaws *ap-east-1.cs.amazonlightsail *ap-east-1.rds.amazonaws *ap-east-2.rds.amazonaws *ap-northeast-1.airflow.amazonaws *ap-northeast-1.cs.amazonlightsail *ap-northeast-1.rds.amazonaws *ap-northeast-2.airflow.amazonaws *ap-northeast-2.cs.amazonlightsail *ap-northeast-2.rds.amazonaws *ap-northeast-3.airflow.amazonaws *ap-northeast-3.rds.amazonaws *ap-south-1.airflow.amazonaws *ap-south-1.cs.amazonlightsail *ap-south-1.rds.amazonaws *ap-south-2.airflow.amazonaws *ap-south-2.rds.amazonaws *ap-southeast-1.airflow.amazonaws *ap-southeast-1.cs.amazonlightsail *ap-southeast-1.rds.amazonaws *ap-southeast-2.airflow.amazonaws *ap-southeast-2.cs.amazonlightsail *ap-southeast-2.rds.amazonaws *ap-southeast-3.airflow.amazonaws *ap-southeast-3.cs.amazonlightsail *ap-southeast-3.rds.amazonaws *ap-southeast-4.airflow.amazonaws *ap-southeast-4.rds.amazonaws *ap-southeast-5.airflow.amazonaws *ap-southeast-5.cs.amazonlightsail *ap-southeast-5.rds.amazonaws *ap-southeast-6.rds.amazonaws *ap-southeast-7.airflow.amazonaws *ap-southeast-7.rds.amazonaws *atlassian-3p *atlassian-3p-us-gov-mod *atlassian-isolated-3p *auiusercontent *awsapprunner *azure.databricksapps *builder.code *ca-central-1.airflow.amazonaws *ca-central-1.cs.amazonlightsail *ca-central-1.rds.amazonaws *ca-west-1.airflow.amazonaws *ca-west-1.rds.amazonaws *compute-1.amazonaws *compute.amazonaws *compute.herokuapp *cursorusercontent *customer-oci *dev-builder.code *dev.adobeaemcloud *devinapps *digitaloceanspaces *elb.amazonaws *eu-central-1.airflow.amazonaws *eu-central-1.cs.amazonlightsail *eu-central-1.rds.amazonaws *eu-central-2.airflow.amazonaws *eu-central-2.rds.amazonaws *eu-north-1.airflow.amazonaws *eu-north-1.cs.amazonlightsail *eu-south-1.airflow.amazonaws *eu-south-2.airflow.amazonaws *eu-south-2.cs.amazonlightsail *eu-west-1.airflow.amazonaws *eu-west-1.cs.amazonlightsail *eu-west-1.rds.amazonaws *eu-west-2.airflow.amazonaws *eu-west-2.cs.amazonlightsail *eu-west-2.rds.amazonaws *eu-west-3.airflow.amazonaws *eu-west-3.cs.amazonlightsail *eu-west-3.rds.amazonaws *il-central-1.airflow.amazonaws *il-central-1.rds.amazonaws *linodeobjects *lutrausercontent *me-central-1.airflow.amazonaws *me-central-1.rds.amazonaws *me-south-1.airflow.amazonaws *me-south-1.rds.amazonaws *metaaiusercontent *mx-central-1.rds.amazonaws *nodebalancer.linode *oaiusercontent *oci.customer-oci *ocp.customer-oci *ocs.customer-oci *oraclecloudapps *oraclegovcloudapps *paywhirl *prairielearn-user-content *qualyhqpartner *qualyhqportal *quipelements *r.appspot *sa-east-1.airflow.amazonaws *sa-east-1.cs.amazonlightsail *sa-east-1.rds.amazonaws *services.clever-cloud *shared.atlassian-3p *shared.atlassian-3p-us-gov-mod *shared.atlassian-isolated-3p *stg-builder.code *us-east-1.airflow.amazonaws *us-east-1.cs.amazonlightsail *us-east-1.rds.amazonaws *us-east-2.airflow.amazonaws *us-east-2.cs.amazonlightsail *us-east-2.rds.amazonaws *us-gov-east-1.rds.amazonaws *us-gov-west-1.rds.amazonaws *us-northeast-1.rds.amazonaws *us-west-1.airflow.amazonaws *us-west-1.rds.amazonaws *us-west-2.airflow.amazonaws *us-west-2.cs.amazonlightsail *us-west-2.rds.amazonaws *vultrobjects *ztna-dingtalk 180r 1cooldns 3utilities 4u @ a2hosted abrdns adobeaemcloud af-south-1.elasticbeanstalk africa alibabacloudcs amazonlightsail amplifyapp analytics-gateway.ap-northeast-1.amazonaws analytics-gateway.ap-northeast-2.amazonaws analytics-gateway.ap-south-1.amazonaws analytics-gateway.ap-southeast-1.amazonaws analytics-gateway.ap-southeast-2.amazonaws analytics-gateway.eu-central-1.amazonaws analytics-gateway.eu-west-1.amazonaws analytics-gateway.us-east-1.amazonaws analytics-gateway.us-east-2.amazonaws analytics-gateway.us-west-2.amazonaws ap-east-1.elasticbeanstalk ap-northeast-1.elasticbeanstalk ap-northeast-2.elasticbeanstalk ap-northeast-3.elasticbeanstalk ap-south-1.elasticbeanstalk ap-south-2.elasticbeanstalk ap-southeast-1.elasticbeanstalk ap-southeast-2.elasticbeanstalk ap-southeast-3.elasticbeanstalk ap-southeast-4.elasticbeanstalk ap-southeast-5.elasticbeanstalk ap-southeast-6.elasticbeanstalk ap-southeast-7.elasticbeanstalk api.myxclade app.render appmedo apps-1and1 apps.aos.qa.quanticxusercontent apps.aos.quanticxusercontent apps.fbsbx appspacehosted appspaceusercontent appspot atmeta auth-fips.us-east-1.amazoncognito auth-fips.us-east-2.amazoncognito auth-fips.us-gov-east-1.amazoncognito auth-fips.us-gov-west-1.amazoncognito auth-fips.us-west-1.amazoncognito auth-fips.us-west-2.amazoncognito auth.af-south-1.amazoncognito auth.ap-east-1.amazoncognito auth.ap-east-2.amazoncognito auth.ap-northeast-1.amazoncognito auth.ap-northeast-2.amazoncognito auth.ap-northeast-3.amazoncognito auth.ap-south-1.amazoncognito auth.ap-south-2.amazoncognito auth.ap-southeast-1.amazoncognito auth.ap-southeast-2.amazoncognito auth.ap-southeast-3.amazoncognito auth.ap-southeast-4.amazoncognito auth.ap-southeast-5.amazoncognito auth.ap-southeast-6.amazoncognito auth.ap-southeast-7.amazoncognito auth.ca-central-1.amazoncognito auth.ca-west-1.amazoncognito auth.eu-central-1.amazoncognito auth.eu-central-2.amazoncognito auth.eu-north-1.amazoncognito auth.eu-south-1.amazoncognito auth.eu-south-2.amazoncognito auth.eu-west-1.amazoncognito auth.eu-west-2.amazoncognito auth.eu-west-3.amazoncognito auth.il-central-1.amazoncognito auth.me-central-1.amazoncognito auth.me-south-1.amazoncognito auth.mx-central-1.amazoncognito auth.sa-east-1.amazoncognito auth.us-east-1.amazoncognito auth.us-east-2.amazoncognito auth.us-west-1.amazoncognito auth.us-west-2.amazoncognito authgear-staging authgearapps aws.databricksapps awsapps awsglobalaccelerator balena-devices barsycenter barsyonline base44-sandbox bbroot bigscoots-staging bkk1.xverstorage blogdns blogspot blogsyte boutir bplaced br builtwithdark bumbleshrimp ca-central-1.elasticbeanstalk ca-west-1.elasticbeanstalk cafjs canva-apps canva-hosted-embed canvacode caracal.mythic-beasts cdn77-storage cechire cf-ipfs ciscofreak claudeusercontent cloud.nospamproxy cloudflare-ipfs cn co codespot consent-portal.bedrock-agentcore.ap-northeast-1.amazonaws consent-portal.bedrock-agentcore.ap-northeast-2.amazonaws consent-portal.bedrock-agentcore.ap-south-1.amazonaws consent-portal.bedrock-agentcore.ap-south-2.amazonaws consent-portal.bedrock-agentcore.ap-southeast-1.amazonaws consent-portal.bedrock-agentcore.ap-southeast-2.amazonaws consent-portal.bedrock-agentcore.ap-southeast-5.amazonaws consent-portal.bedrock-agentcore.ap-southeast-7.amazonaws consent-portal.bedrock-agentcore.ca-central-1.amazonaws consent-portal.bedrock-agentcore.eu-central-1.amazonaws consent-portal.bedrock-agentcore.eu-north-1.amazonaws consent-portal.bedrock-agentcore.eu-south-1.amazonaws consent-portal.bedrock-agentcore.eu-south-2.amazonaws consent-portal.bedrock-agentcore.eu-west-1.amazonaws consent-portal.bedrock-agentcore.eu-west-2.amazonaws consent-portal.bedrock-agentcore.eu-west-3.amazonaws consent-portal.bedrock-agentcore.sa-east-1.amazonaws consent-portal.bedrock-agentcore.us-east-1.amazonaws consent-portal.bedrock-agentcore.us-east-2.amazonaws consent-portal.bedrock-agentcore.us-gov-west-1.amazonaws consent-portal.bedrock-agentcore.us-west-1.amazonaws consent-portal.bedrock-agentcore.us-west-2.amazonaws cprapid cpserver customer.mythic-beasts cutveysites damnserver dattolocal dattorelay dattoweb ddnsfree ddnsgeek ddnsguru ddnsking de de.object.ncloudstorage demo.datadetect demo.jelastic deployagent deus-canvas dev.project-study discordsays discordsez ditchyourip dnsabr dnsalias dnsdojo dnsiskinky doesntexist dojin dontexist doomdns dopaas drayddns dreamhosters drive-platform dsmynas durumis dyn-o-saur dynalias dyndns-at-home dyndns-at-work dyndns-blog dyndns-free dyndns-home dyndns-ip dyndns-mail dyndns-office dyndns-pics dyndns-remote dyndns-server dyndns-web dyndns-wiki dyndns-work dynns dynuddns dynuhosting elasticbeanstalk emrappui-prod.af-south-1.amazonaws emrappui-prod.ap-east-1.amazonaws emrappui-prod.ap-northeast-1.amazonaws emrappui-prod.ap-northeast-2.amazonaws emrappui-prod.ap-northeast-3.amazonaws emrappui-prod.ap-south-1.amazonaws emrappui-prod.ap-south-2.amazonaws emrappui-prod.ap-southeast-1.amazonaws emrappui-prod.ap-southeast-2.amazonaws emrappui-prod.ap-southeast-3.amazonaws emrappui-prod.ap-southeast-4.amazonaws emrappui-prod.ca-central-1.amazonaws emrappui-prod.ca-west-1.amazonaws emrappui-prod.eu-central-1.amazonaws emrappui-prod.eu-central-2.amazonaws emrappui-prod.eu-north-1.amazonaws emrappui-prod.eu-south-1.amazonaws emrappui-prod.eu-south-2.amazonaws emrappui-prod.eu-west-1.amazonaws emrappui-prod.eu-west-2.amazonaws emrappui-prod.eu-west-3.amazonaws emrappui-prod.il-central-1.amazonaws emrappui-prod.me-central-1.amazonaws emrappui-prod.me-south-1.amazonaws emrappui-prod.sa-east-1.amazonaws emrappui-prod.us-east-1.amazonaws emrappui-prod.us-east-2.amazonaws emrappui-prod.us-gov-east-1.amazonaws emrappui-prod.us-gov-west-1.amazonaws emrappui-prod.us-west-1.amazonaws emrappui-prod.us-west-2.amazonaws emrnotebooks-prod.af-south-1.amazonaws emrnotebooks-prod.ap-east-1.amazonaws emrnotebooks-prod.ap-northeast-1.amazonaws emrnotebooks-prod.ap-northeast-2.amazonaws emrnotebooks-prod.ap-northeast-3.amazonaws emrnotebooks-prod.ap-south-1.amazonaws emrnotebooks-prod.ap-south-2.amazonaws emrnotebooks-prod.ap-southeast-1.amazonaws emrnotebooks-prod.ap-southeast-2.amazonaws emrnotebooks-prod.ap-southeast-3.amazonaws emrnotebooks-prod.ap-southeast-4.amazonaws emrnotebooks-prod.ca-central-1.amazonaws emrnotebooks-prod.ca-west-1.amazonaws emrnotebooks-prod.eu-central-1.amazonaws emrnotebooks-prod.eu-central-2.amazonaws emrnotebooks-prod.eu-north-1.amazonaws emrnotebooks-prod.eu-south-1.amazonaws emrnotebooks-prod.eu-south-2.amazonaws emrnotebooks-prod.eu-west-1.amazonaws emrnotebooks-prod.eu-west-2.amazonaws emrnotebooks-prod.eu-west-3.amazonaws emrnotebooks-prod.il-central-1.amazonaws emrnotebooks-prod.me-central-1.amazonaws emrnotebooks-prod.me-south-1.amazonaws emrnotebooks-prod.sa-east-1.amazonaws emrnotebooks-prod.us-east-1.amazonaws emrnotebooks-prod.us-east-2.amazonaws emrnotebooks-prod.us-gov-east-1.amazonaws emrnotebooks-prod.us-gov-west-1.amazonaws emrnotebooks-prod.us-west-1.amazonaws emrnotebooks-prod.us-west-2.amazonaws emrstudio-prod.af-south-1.amazonaws emrstudio-prod.ap-east-1.amazonaws emrstudio-prod.ap-northeast-1.amazonaws emrstudio-prod.ap-northeast-2.amazonaws emrstudio-prod.ap-northeast-3.amazonaws emrstudio-prod.ap-south-1.amazonaws emrstudio-prod.ap-south-2.amazonaws emrstudio-prod.ap-southeast-1.amazonaws emrstudio-prod.ap-southeast-2.amazonaws emrstudio-prod.ap-southeast-3.amazonaws emrstudio-prod.ap-southeast-4.amazonaws emrstudio-prod.ca-central-1.amazonaws emrstudio-prod.ca-west-1.amazonaws emrstudio-prod.eu-central-1.amazonaws emrstudio-prod.eu-central-2.amazonaws emrstudio-prod.eu-north-1.amazonaws emrstudio-prod.eu-south-1.amazonaws emrstudio-prod.eu-south-2.amazonaws emrstudio-prod.eu-west-1.amazonaws emrstudio-prod.eu-west-2.amazonaws emrstudio-prod.eu-west-3.amazonaws emrstudio-prod.il-central-1.amazonaws emrstudio-prod.me-central-1.amazonaws emrstudio-prod.me-south-1.amazonaws emrstudio-prod.sa-east-1.amazonaws emrstudio-prod.us-east-1.amazonaws emrstudio-prod.us-east-2.amazonaws emrstudio-prod.us-gov-east-1.amazonaws emrstudio-prod.us-gov-west-1.amazonaws emrstudio-prod.us-west-1.amazonaws emrstudio-prod.us-west-2.amazonaws encoreapi est-a-la-maison est-a-la-masion est-le-patron est-mon-blogueur eu eu-1.evennode eu-2.evennode eu-3.evennode eu-4.evennode eu-central-1.elasticbeanstalk eu-central-2.elasticbeanstalk eu-north-1.elasticbeanstalk eu-south-1.elasticbeanstalk eu-south-2.elasticbeanstalk eu-west-1.elasticbeanstalk eu-west-2.elasticbeanstalk eu-west-3.elasticbeanstalk eu.meteorapp eu.pythonanywhere eu1-plenit execute-api.af-south-1.amazonaws execute-api.ap-east-1.amazonaws execute-api.ap-northeast-1.amazonaws execute-api.ap-northeast-2.amazonaws execute-api.ap-northeast-3.amazonaws execute-api.ap-south-1.amazonaws execute-api.ap-south-2.amazonaws execute-api.ap-southeast-1.amazonaws execute-api.ap-southeast-2.amazonaws execute-api.ap-southeast-3.amazonaws execute-api.ap-southeast-4.amazonaws execute-api.ap-southeast-5.amazonaws execute-api.ca-central-1.amazonaws execute-api.ca-west-1.amazonaws execute-api.eu-central-1.amazonaws execute-api.eu-central-2.amazonaws execute-api.eu-north-1.amazonaws execute-api.eu-south-1.amazonaws execute-api.eu-south-2.amazonaws execute-api.eu-west-1.amazonaws execute-api.eu-west-2.amazonaws execute-api.eu-west-3.amazonaws execute-api.il-central-1.amazonaws execute-api.me-central-1.amazonaws execute-api.me-south-1.amazonaws execute-api.sa-east-1.amazonaws execute-api.us-east-1.amazonaws execute-api.us-east-2.amazonaws execute-api.us-gov-east-1.amazonaws execute-api.us-gov-west-1.amazonaws execute-api.us-west-1.amazonaws execute-api.us-west-2.amazonaws familyds fastly-edge fastly-terrarium fastvps-server fentiger.mythic-beasts firebaseapp firewall-gateway fldrv forgeblocks frame.awenusercontent frame.claudeusercontent framercanvas framersandbox freebox-os freeboxos freemyip freshasite from-ak from-al from-ar from-ca from-ct from-dc from-de from-fl from-ga from-hi from-ia from-id from-il from-in from-ks from-ky from-ma from-md from-mi from-mn from-mo from-ms from-mt from-nc from-nd from-ne from-nh from-nj from-nm from-nv from-oh from-ok from-or from-pa from-pr from-ri from-sc from-sd from-tn from-tx from-ut from-va from-vt from-wa from-wi from-wv from-wy gcorecdn gcp.databricksapps geekgalaxy gentapps gentlentapis getmyip giize githubusercontent gleeze googleapis googlecode gotdns gotpantheon gr grayjayleagues hatenablog hatenadiary health-carereform hercules-dev herokuapp hk hobby-site homelinux homesecuritymac homesecuritypc homeunix hosted-by-files hostedpi hotelwithflight html2site iamallama il-central-1.elasticbeanstalk instance.datadetect ip-ddns ip.linodeusercontent is-a-anarchist is-a-blogger is-a-bookkeeper is-a-bulls-fan is-a-caterer is-a-chef is-a-conservative is-a-cpa is-a-cubicle-slave is-a-democrat is-a-designer is-a-doctor is-a-financialadvisor is-a-geek is-a-green is-a-guru is-a-hard-worker is-a-hunter is-a-landscaper is-a-lawyer is-a-liberal is-a-libertarian is-a-llama is-a-musician is-a-nascarfan is-a-nurse is-a-painter is-a-personaltrainer is-a-photographer is-a-player is-a-republican is-a-rockstar is-a-socialist is-a-student is-a-teacher is-a-techie is-a-therapist is-an-accountant is-an-actor is-an-actress is-an-anarchist is-an-artist is-an-engineer is-an-entertainer is-certified is-gone is-into-anime is-into-cars is-into-cartoons is-into-games is-leet is-not-certified is-slick is-uberleet is-with-theband isa-geek isa-hockeynut issmarterthanyou it jcloud-ver-jpc.ik-server jcloud.ik-server jdevcloud jed.wafaicloud jp.jp4.object.ncpstorage jp.jp4.object.private.ncpstorage jp.jp5.object.ncpstorage jp.jp5.object.private.ncpstorage jp.object.ncpstorage jp.object.private.ncpstorage jpn js.wpenginepowered kasserver kgdrop kozow kr-naver-dev.ncloudstorage kr-naver-dev.website.ncloudstorage kr-naver.ncloudstorage kr-naver.website.ncloudstorage kr-private.gov-ncloudstorage kr-private.ncloudstorage kr.gov-ncloudstorage kr.ncloudstorage kr.object.fin-ncloudstorage kr.object.gov-ncloudstorage kr.object.ncloudstorage kr.object.ncpstorage kr.object.private.fin-ncloudstorage kr.object.private.gov-ncloudstorage kr.object.private.ncloudstorage kr.object.private.ncpstorage kr.objectstorage.ncloud kr.website.ncloudstorage krs.object.gov-ncloudstorage krs.object.private.gov-ncloudstorage la1-plenit ladesk likes-pie likescandy live-website localtonet logoip loseyourip lovableproject lpusercontent lynx.mythic-beasts magicpatternsapp me-central-1.elasticbeanstalk me-south-1.elasticbeanstalk media.strapiapp members.linode messwithdns meteorapp mex miniserver miovisionusercontent mochausercontent modelscape mrap.accesspoint.s3-global.amazonaws mwcloudnonprod myactivedirectory myasustor mycloudnas mydatto mydbserver mydobiss myiphost mynascloud myoxypages myqnapcloud mysecuritycamera myshopblocks myshopify myspreadshop mytabit mytuleap myvnc myxclade neat-url net-freaks nfshost ninjaneer-sites o365.cloud.nospamproxy ocelot.mythic-beasts on-aptible on-forge on-vapor oncilla.mythic-beasts onhomemade onmajoriso onrender onthewifi onza.mythic-beasts ooguy operaunite orsites outsystemscloud ownprovider paas.hosted-by-previder paas.massivegrid pages.wiardweb pagespeedmobilizer pgfog phronsandbox phronusercontent pivohosting pixolino playstation-cloud pleskns point2this polyspace postman-echo preview.emergentagent preview.vekrunapp pro.typeform pythonanywhere qa2 qbuser qualifioapp quicksytes rackmaze rag-cloud-ch.hosteur rag-cloud.hosteur readthedocs-hosted remotewd reservd rhcloud rice-labs routingthecloud ru ryd.wafaicloud s3-1.amazonaws s3-accesspoint-fips.ca-central-1.amazonaws s3-accesspoint-fips.ca-west-1.amazonaws s3-accesspoint-fips.dualstack.ca-central-1.amazonaws s3-accesspoint-fips.dualstack.ca-west-1.amazonaws s3-accesspoint-fips.dualstack.us-east-1.amazonaws s3-accesspoint-fips.dualstack.us-east-2.amazonaws s3-accesspoint-fips.dualstack.us-gov-east-1.amazonaws s3-accesspoint-fips.dualstack.us-gov-west-1.amazonaws s3-accesspoint-fips.dualstack.us-west-1.amazonaws s3-accesspoint-fips.dualstack.us-west-2.amazonaws s3-accesspoint-fips.us-east-1.amazonaws s3-accesspoint-fips.us-east-2.amazonaws s3-accesspoint-fips.us-gov-east-1.amazonaws s3-accesspoint-fips.us-gov-west-1.amazonaws s3-accesspoint-fips.us-west-1.amazonaws s3-accesspoint-fips.us-west-2.amazonaws s3-accesspoint.af-south-1.amazonaws s3-accesspoint.ap-east-1.amazonaws s3-accesspoint.ap-northeast-1.amazonaws s3-accesspoint.ap-northeast-2.amazonaws s3-accesspoint.ap-northeast-3.amazonaws s3-accesspoint.ap-south-1.amazonaws s3-accesspoint.ap-south-2.amazonaws s3-accesspoint.ap-southeast-1.amazonaws s3-accesspoint.ap-southeast-2.amazonaws s3-accesspoint.ap-southeast-3.amazonaws s3-accesspoint.ap-southeast-4.amazonaws s3-accesspoint.ap-southeast-5.amazonaws s3-accesspoint.ca-central-1.amazonaws s3-accesspoint.ca-west-1.amazonaws s3-accesspoint.dualstack.af-south-1.amazonaws s3-accesspoint.dualstack.ap-east-1.amazonaws s3-accesspoint.dualstack.ap-northeast-1.amazonaws s3-accesspoint.dualstack.ap-northeast-2.amazonaws s3-accesspoint.dualstack.ap-northeast-3.amazonaws s3-accesspoint.dualstack.ap-south-1.amazonaws s3-accesspoint.dualstack.ap-south-2.amazonaws s3-accesspoint.dualstack.ap-southeast-1.amazonaws s3-accesspoint.dualstack.ap-southeast-2.amazonaws s3-accesspoint.dualstack.ap-southeast-3.amazonaws s3-accesspoint.dualstack.ap-southeast-4.amazonaws s3-accesspoint.dualstack.ap-southeast-5.amazonaws s3-accesspoint.dualstack.ca-central-1.amazonaws s3-accesspoint.dualstack.ca-west-1.amazonaws s3-accesspoint.dualstack.eu-central-1.amazonaws s3-accesspoint.dualstack.eu-central-2.amazonaws s3-accesspoint.dualstack.eu-north-1.amazonaws s3-accesspoint.dualstack.eu-south-1.amazonaws s3-accesspoint.dualstack.eu-south-2.amazonaws s3-accesspoint.dualstack.eu-west-1.amazonaws s3-accesspoint.dualstack.eu-west-2.amazonaws s3-accesspoint.dualstack.eu-west-3.amazonaws s3-accesspoint.dualstack.il-central-1.amazonaws s3-accesspoint.dualstack.me-central-1.amazonaws s3-accesspoint.dualstack.me-south-1.amazonaws s3-accesspoint.dualstack.sa-east-1.amazonaws s3-accesspoint.dualstack.us-east-1.amazonaws s3-accesspoint.dualstack.us-east-2.amazonaws s3-accesspoint.dualstack.us-gov-east-1.amazonaws s3-accesspoint.dualstack.us-gov-west-1.amazonaws s3-accesspoint.dualstack.us-west-1.amazonaws s3-accesspoint.dualstack.us-west-2.amazonaws s3-accesspoint.eu-central-1.amazonaws s3-accesspoint.eu-central-2.amazonaws s3-accesspoint.eu-north-1.amazonaws s3-accesspoint.eu-south-1.amazonaws s3-accesspoint.eu-south-2.amazonaws s3-accesspoint.eu-west-1.amazonaws s3-accesspoint.eu-west-2.amazonaws s3-accesspoint.eu-west-3.amazonaws s3-accesspoint.il-central-1.amazonaws s3-accesspoint.me-central-1.amazonaws s3-accesspoint.me-south-1.amazonaws s3-accesspoint.sa-east-1.amazonaws s3-accesspoint.us-east-1.amazonaws s3-accesspoint.us-east-2.amazonaws s3-accesspoint.us-gov-east-1.amazonaws s3-accesspoint.us-gov-west-1.amazonaws s3-accesspoint.us-west-1.amazonaws s3-accesspoint.us-west-2.amazonaws s3-ap-east-1.amazonaws s3-ap-northeast-1.amazonaws s3-ap-northeast-2.amazonaws s3-ap-northeast-3.amazonaws s3-ap-south-1.amazonaws s3-ap-southeast-1.amazonaws s3-ap-southeast-2.amazonaws s3-ca-central-1.amazonaws s3-deprecated.ap-southeast-5.amazonaws s3-deprecated.eu-west-1.amazonaws s3-deprecated.us-east-1.amazonaws s3-deprecated.us-east-2.amazonaws s3-deprecated.us-west-2.amazonaws s3-eu-central-1.amazonaws s3-eu-north-1.amazonaws s3-eu-west-1.amazonaws s3-eu-west-2.amazonaws s3-eu-west-3.amazonaws s3-external-1.amazonaws s3-fips-us-gov-east-1.amazonaws s3-fips-us-gov-west-1.amazonaws s3-fips.ca-central-1.amazonaws s3-fips.ca-west-1.amazonaws s3-fips.dualstack.ca-central-1.amazonaws s3-fips.dualstack.ca-west-1.amazonaws s3-fips.dualstack.us-east-1.amazonaws s3-fips.dualstack.us-east-2.amazonaws s3-fips.dualstack.us-gov-east-1.amazonaws s3-fips.dualstack.us-gov-west-1.amazonaws s3-fips.dualstack.us-west-1.amazonaws s3-fips.dualstack.us-west-2.amazonaws s3-fips.us-east-1.amazonaws s3-fips.us-east-2.amazonaws s3-fips.us-gov-east-1.amazonaws s3-fips.us-gov-west-1.amazonaws s3-fips.us-west-1.amazonaws s3-fips.us-west-2.amazonaws s3-me-south-1.amazonaws s3-object-lambda.af-south-1.amazonaws s3-object-lambda.ap-east-1.amazonaws s3-object-lambda.ap-northeast-1.amazonaws s3-object-lambda.ap-northeast-2.amazonaws s3-object-lambda.ap-northeast-3.amazonaws s3-object-lambda.ap-south-1.amazonaws s3-object-lambda.ap-south-2.amazonaws s3-object-lambda.ap-southeast-1.amazonaws s3-object-lambda.ap-southeast-2.amazonaws s3-object-lambda.ap-southeast-3.amazonaws s3-object-lambda.ap-southeast-4.amazonaws s3-object-lambda.ap-southeast-5.amazonaws s3-object-lambda.ca-central-1.amazonaws s3-object-lambda.ca-west-1.amazonaws s3-object-lambda.eu-central-1.amazonaws s3-object-lambda.eu-central-2.amazonaws s3-object-lambda.eu-north-1.amazonaws s3-object-lambda.eu-south-1.amazonaws s3-object-lambda.eu-south-2.amazonaws s3-object-lambda.eu-west-1.amazonaws s3-object-lambda.eu-west-2.amazonaws s3-object-lambda.eu-west-3.amazonaws s3-object-lambda.il-central-1.amazonaws s3-object-lambda.me-central-1.amazonaws s3-object-lambda.me-south-1.amazonaws s3-object-lambda.sa-east-1.amazonaws s3-object-lambda.us-east-1.amazonaws s3-object-lambda.us-east-2.amazonaws s3-object-lambda.us-gov-east-1.amazonaws s3-object-lambda.us-gov-west-1.amazonaws s3-object-lambda.us-west-1.amazonaws s3-object-lambda.us-west-2.amazonaws s3-sa-east-1.amazonaws s3-us-east-2.amazonaws s3-us-gov-east-1.amazonaws s3-us-gov-west-1.amazonaws s3-us-west-1.amazonaws s3-us-west-2.amazonaws s3-website-ap-northeast-1.amazonaws s3-website-ap-southeast-1.amazonaws s3-website-ap-southeast-2.amazonaws s3-website-eu-west-1.amazonaws s3-website-jp.object.ncpstorage s3-website-sa-east-1.amazonaws s3-website-us-east-1.amazonaws s3-website-us-gov-west-1.amazonaws s3-website-us-west-1.amazonaws s3-website-us-west-2.amazonaws s3-website.af-south-1.amazonaws s3-website.ap-east-1.amazonaws s3-website.ap-northeast-1.amazonaws s3-website.ap-northeast-2.amazonaws s3-website.ap-northeast-3.amazonaws s3-website.ap-south-1.amazonaws s3-website.ap-south-2.amazonaws s3-website.ap-southeast-1.amazonaws s3-website.ap-southeast-2.amazonaws s3-website.ap-southeast-3.amazonaws s3-website.ap-southeast-4.amazonaws s3-website.ap-southeast-5.amazonaws s3-website.ca-central-1.amazonaws s3-website.ca-west-1.amazonaws s3-website.de.object.ncloudstorage s3-website.dualstack.af-south-1.amazonaws s3-website.dualstack.ap-northeast-1.amazonaws s3-website.dualstack.ap-northeast-2.amazonaws s3-website.dualstack.ap-northeast-3.amazonaws s3-website.dualstack.ap-south-1.amazonaws s3-website.dualstack.ap-south-2.amazonaws s3-website.dualstack.ap-southeast-1.amazonaws s3-website.dualstack.ap-southeast-2.amazonaws s3-website.dualstack.ap-southeast-3.amazonaws s3-website.dualstack.ap-southeast-4.amazonaws s3-website.dualstack.ap-southeast-5.amazonaws s3-website.dualstack.ca-central-1.amazonaws s3-website.dualstack.ca-west-1.amazonaws s3-website.dualstack.eu-central-1.amazonaws s3-website.dualstack.eu-central-2.amazonaws s3-website.dualstack.eu-south-1.amazonaws s3-website.dualstack.eu-south-2.amazonaws s3-website.dualstack.eu-west-1.amazonaws s3-website.dualstack.eu-west-3.amazonaws s3-website.dualstack.il-central-1.amazonaws s3-website.dualstack.me-central-1.amazonaws s3-website.dualstack.sa-east-1.amazonaws s3-website.dualstack.us-east-1.amazonaws s3-website.dualstack.us-east-2.amazonaws s3-website.dualstack.us-gov-east-1.amazonaws s3-website.dualstack.us-gov-west-1.amazonaws s3-website.dualstack.us-west-1.amazonaws s3-website.dualstack.us-west-2.amazonaws s3-website.eu-central-1.amazonaws s3-website.eu-central-2.amazonaws s3-website.eu-north-1.amazonaws s3-website.eu-south-1.amazonaws s3-website.eu-south-2.amazonaws s3-website.eu-west-1.amazonaws s3-website.eu-west-2.amazonaws s3-website.eu-west-3.amazonaws s3-website.il-central-1.amazonaws s3-website.kr.object.fin-ncloudstorage s3-website.kr.object.gov-ncloudstorage s3-website.kr.object.ncloudstorage s3-website.krs.object.gov-ncloudstorage s3-website.me-central-1.amazonaws s3-website.me-south-1.amazonaws s3-website.sa-east-1.amazonaws s3-website.sg.object.ncloudstorage s3-website.us-east-1.amazonaws s3-website.us-east-2.amazonaws s3-website.us-gov-east-1.amazonaws s3-website.us-gov-west-1.amazonaws s3-website.us-west-1.amazonaws s3-website.us-west-2.amazonaws s3-website.us.object.ncloudstorage s3.af-south-1.amazonaws s3.amazonaws s3.ap-east-1.amazonaws s3.ap-northeast-1.amazonaws s3.ap-northeast-2.amazonaws s3.ap-northeast-3.amazonaws s3.ap-south-1.amazonaws s3.ap-south-2.amazonaws s3.ap-southeast-1.amazonaws s3.ap-southeast-2.amazonaws s3.ap-southeast-3.amazonaws s3.ap-southeast-4.amazonaws s3.ap-southeast-5.amazonaws s3.ca-central-1.amazonaws s3.ca-west-1.amazonaws s3.dualstack.af-south-1.amazonaws s3.dualstack.ap-east-1.amazonaws s3.dualstack.ap-northeast-1.amazonaws s3.dualstack.ap-northeast-2.amazonaws s3.dualstack.ap-northeast-3.amazonaws s3.dualstack.ap-south-1.amazonaws s3.dualstack.ap-south-2.amazonaws s3.dualstack.ap-southeast-1.amazonaws s3.dualstack.ap-southeast-2.amazonaws s3.dualstack.ap-southeast-3.amazonaws s3.dualstack.ap-southeast-4.amazonaws s3.dualstack.ap-southeast-5.amazonaws s3.dualstack.ca-central-1.amazonaws s3.dualstack.ca-west-1.amazonaws s3.dualstack.eu-central-1.amazonaws s3.dualstack.eu-central-2.amazonaws s3.dualstack.eu-north-1.amazonaws s3.dualstack.eu-south-1.amazonaws s3.dualstack.eu-south-2.amazonaws s3.dualstack.eu-west-1.amazonaws s3.dualstack.eu-west-2.amazonaws s3.dualstack.eu-west-3.amazonaws s3.dualstack.il-central-1.amazonaws s3.dualstack.me-central-1.amazonaws s3.dualstack.me-south-1.amazonaws s3.dualstack.sa-east-1.amazonaws s3.dualstack.us-east-1.amazonaws s3.dualstack.us-east-2.amazonaws s3.dualstack.us-gov-east-1.amazonaws s3.dualstack.us-gov-west-1.amazonaws s3.dualstack.us-west-1.amazonaws s3.dualstack.us-west-2.amazonaws s3.eu-central-1.amazonaws s3.eu-central-2.amazonaws s3.eu-north-1.amazonaws s3.eu-south-1.amazonaws s3.eu-south-2.amazonaws s3.eu-west-1.amazonaws s3.eu-west-2.amazonaws s3.eu-west-3.amazonaws s3.il-central-1.amazonaws s3.me-central-1.amazonaws s3.me-south-1.amazonaws s3.sa-east-1.amazonaws s3.us-east-1.amazonaws s3.us-east-2.amazonaws s3.us-gov-east-1.amazonaws s3.us-gov-west-1.amazonaws s3.us-west-1.amazonaws s3.us-west-2.amazonaws sa sa-east-1.elasticbeanstalk sakuratan sakuraweb same-app same-preview saves-the-whales securitytactics selfip sells-for-less sells-for-u servebbs servebeer servecounterstrike serveexchange serveftp servegame servehalflife servehttp servehumour serveirc servemp3 servep2p servepics servequake servesarcasm sg.object.ncloudstorage sg.object.private.ncloudstorage sg.objectstorage.ncloud shipstatic shopitsite siiites simple-url simplesite site.tb-hosting sites.aspirethemes smushcdn space-to-rent sphinx.mythic-beasts stackhero-network staging.wordsmithmcpcontent static.observableusercontent strapiapp streak-link streaklinks streakusercontent streamlitapp stufftoread subsc-pay taveusercontent teaches-yoga temp-dns theworkpc thingdustdata townnews-staging try-snowplow trycloudflare tuleap-partners uk unusualperson upsunapp us us-1.evennode us-2.evennode us-3.evennode us-4.evennode us-east-1.amazonaws us-east-1.elasticbeanstalk us-east-2.elasticbeanstalk us-gov-east-1.elasticbeanstalk us-gov-west-1.elasticbeanstalk us-west-1.elasticbeanstalk us-west-2.elasticbeanstalk us.object.ncloudstorage us1-plenit vfs.cloud9.af-south-1.amazonaws vfs.cloud9.ap-east-1.amazonaws vfs.cloud9.ap-northeast-1.amazonaws vfs.cloud9.ap-northeast-2.amazonaws vfs.cloud9.ap-northeast-3.amazonaws vfs.cloud9.ap-south-1.amazonaws vfs.cloud9.ap-southeast-1.amazonaws vfs.cloud9.ap-southeast-2.amazonaws vfs.cloud9.ca-central-1.amazonaws vfs.cloud9.eu-central-1.amazonaws vfs.cloud9.eu-north-1.amazonaws vfs.cloud9.eu-south-1.amazonaws vfs.cloud9.eu-west-1.amazonaws vfs.cloud9.eu-west-2.amazonaws vfs.cloud9.eu-west-3.amazonaws vfs.cloud9.il-central-1.amazonaws vfs.cloud9.me-south-1.amazonaws vfs.cloud9.sa-east-1.amazonaws vfs.cloud9.us-east-1.amazonaws vfs.cloud9.us-east-2.amazonaws vfs.cloud9.us-west-1.amazonaws vfs.cloud9.us-west-2.amazonaws visordeploy vivenushop vs.mythic-beasts w-corp-staticblitz w-credentialless-staticblitz w-staticblitz webadorsite webspace-host webview-assets.aws-cloud9.af-south-1.amazonaws webview-assets.aws-cloud9.ap-east-1.amazonaws webview-assets.aws-cloud9.ap-northeast-1.amazonaws webview-assets.aws-cloud9.ap-northeast-2.amazonaws webview-assets.aws-cloud9.ap-northeast-3.amazonaws webview-assets.aws-cloud9.ap-south-1.amazonaws webview-assets.aws-cloud9.ap-southeast-1.amazonaws webview-assets.aws-cloud9.ap-southeast-2.amazonaws webview-assets.aws-cloud9.ca-central-1.amazonaws webview-assets.aws-cloud9.eu-central-1.amazonaws webview-assets.aws-cloud9.eu-north-1.amazonaws webview-assets.aws-cloud9.eu-south-1.amazonaws webview-assets.aws-cloud9.eu-west-1.amazonaws webview-assets.aws-cloud9.eu-west-2.amazonaws webview-assets.aws-cloud9.eu-west-3.amazonaws webview-assets.aws-cloud9.il-central-1.amazonaws webview-assets.aws-cloud9.me-south-1.amazonaws webview-assets.aws-cloud9.sa-east-1.amazonaws webview-assets.aws-cloud9.us-east-1.amazonaws webview-assets.aws-cloud9.us-east-2.amazonaws webview-assets.aws-cloud9.us-west-1.amazonaws webview-assets.aws-cloud9.us-west-2.amazonaws webview-assets.cloud9.af-south-1.amazonaws webview-assets.cloud9.ap-east-1.amazonaws webview-assets.cloud9.ap-northeast-1.amazonaws webview-assets.cloud9.ap-northeast-2.amazonaws webview-assets.cloud9.ap-northeast-3.amazonaws webview-assets.cloud9.ap-south-1.amazonaws webview-assets.cloud9.ap-southeast-1.amazonaws webview-assets.cloud9.ap-southeast-2.amazonaws webview-assets.cloud9.ca-central-1.amazonaws webview-assets.cloud9.eu-central-1.amazonaws webview-assets.cloud9.eu-north-1.amazonaws webview-assets.cloud9.eu-south-1.amazonaws webview-assets.cloud9.eu-west-1.amazonaws webview-assets.cloud9.eu-west-2.amazonaws webview-assets.cloud9.eu-west-3.amazonaws webview-assets.cloud9.me-south-1.amazonaws webview-assets.cloud9.sa-east-1.amazonaws webview-assets.cloud9.us-east-1.amazonaws webview-assets.cloud9.us-east-2.amazonaws webview-assets.cloud9.us-west-1.amazonaws webview-assets.cloud9.us-west-2.amazonaws wiredbladehosting withgoogle withyoutube wixsite wixstudio woltlab-demo wordsmithmcpcontent workisboring wpdevcloud wpenginepowered wphostedmail wpmucdn writesthisblog x.mythic-beasts x0 xen.prgmr xtooldevice yali.mythic-beasts yolasite za |
commbank @ |
community @ myforum nog ravendb |
company @ mybox |
compare @ |
computer @ |
comsec @ |
condos @ |
construction @ |
consulting @ |
contact @ |
contractors @ |
cooking @ |
cool @ de elementor |
coop @ |
corsica @ |
country @ |
coupon @ |
coupons @ |
courses @ |
cpa @ |
cr @ ac co ed fi go or sa |
credit @ |
creditcard @ |
creditunion @ |
cricket @ |
crown @ |
crs @ |
cruise @ |
cruises @ |
cu @ com edu gob inf nat net org |
cuisinella @ |
cv @ co com dev edu id int net nome org publ store |
cw @ com edu net org |
cx @ assessments ath calculators cloudns funnels gov info paynow quizzes researched tests |
cy @ ac biz com ekloges gov j.scaleforce.com ltd mil net org press pro tm |
cymru @ |
cyou @ |
cz *cloud.metacentrum @ co custom.metacentrum e4 flt.cloud.muni gov pdaspace realm rsc.contentproxy9 usr.cloud.muni |
dad @ |
dance @ |
data @ |
date @ |
dating @ |
datsun @ |
day @ |
dclk @ |
dds @ |
de *bwcloud-os-instance *frusky *xenonconnect 123webseite 12hp 2ix 4lima @ barsy bplaced co com community-pro customer.speedpartner ddnss ddnssec diskussionsbereich dnshome dnsupdater dyn-berlin dyn-ip24 dyn.cosidns dyn.ddnss dyn.home-webserver dynamisches-dns dyndns.ddnss dyndns1 dyndnssec firewall-gateway fuettertdasnetz git-repos goip gov heimdns home-webserver home64 in-berlin in-brb in-butter in-dsl in-vpn internet-dns io.noc.ruhr-uni-bochum ipv64 iservschule isteingeek istmein keymachine l-o-g-i-n lcube-server lebtimnetz leitungsen lima-city logoip mein-iserv my my-gateway my-router myhome-server myspreadshop pages-research.it.hs-heilbronn pages.it.hs-heilbronn rub ruhr-uni-bochum schuldock schulplattform schulserver spdns square7 srvdns svn-repos taifun-dns test-iserv traeumtgerade virtual-user virtualuser webspaceconfig xn--gnstigbestellen-zvb xn--gnstigliefern-wob |
deal @ |
dealer @ |
deals @ |
degree @ |
delivery @ |
dell @ |
deloitte @ |
delta @ |
democrat @ |
dental @ |
dentist @ |
desi @ |
design @ bss graphic |
dev *aa.crm *ab.crm *ac.crm *ad.crm *ae.crm *af.crm *ci.crm *d.crm *gateway *inbrowser *lcl *lclstage *pa.crm *pb.crm *pc.crm *pd.crm *pe.crm *pf.crm *replit *s.brave *stg *stgstage *teams.replit *user.localcert *w.crm *wa.crm *wb.crm *wc.crm *wd.crm *we.crm *webhare *wf.crm @ abyme apac.smithbox api.lp aws.smithbox azure.smithbox barsy bearblog botdash brave codepen deno deno-staging digicompute draftbit erp eu.smithbox fly githubpreview grebedoc hrsn is-a is-a-fullstack is-a-good is-cool is-not-a iserv lancert localplayer loginline louped lp mediatech mocha-sandbox modx myaddr ngrok ngrok-free objects.lp on.spaceapp onamp pagelemon pages panel payload platter-app r2 relay.evervault reliantlabs reliantpreview runcontainers runkeg shipo sites.reliantlabs smithbox t3.storage t3.storageapi threadedstack uncld vercel vivenushop web.erp wolkie workers xmit |
dhl @ |
diamonds @ |
diet @ |
digital @ |
direct @ libp2p |
directory @ |
discount @ |
discover @ |
dish @ |
diy @ discourse |
dj @ |
dk 123hjemmeside @ biz co firm myspreadshop reg store |
dm @ co com edu gov net org |
dnp @ |
do @ art com edu gob gov mil net org sld web |
docs @ |
doctor @ |
dog @ |
domains @ |
dot @ |
download @ |
drive @ |
dtv @ |
dubai @ |
dupont @ |
durban @ |
dvag @ |
dvr @ |
dz @ art asso com edu gov net org pol soc tm |
earth @ |
eat @ |
ec @ abg adm agron arqt art bar base chef com cont cpa cue dent dgn disco doc edu eng esm fin fot gal gob gov gye ibr info k12 lat loj med mil mktg mon net ntr odont official org pro prof psic psiq pub rio rrpp sal tech tul tur uio vet xxx |
eco @ |
edeka @ |
edu @ git-pages.rit |
education @ co |
ee @ aip com edu fie gov lib med org pri riik |
eg @ ac com edu eun gov info me mil name net org sci sport tv |
email @ intouch p.tawk p.tawkto |
emerck @ |
energy @ |
engineer @ |
engineering @ |
enterprises @ |
epson @ |
equipment @ |
er *@ |
ericsson @ |
erni @ |
es 123miweb @ com edu gob myspreadshop nom org |
esq @ |
estate *compute @ |
et @ biz com edu gov info name net org |
eu *nxa *transurl @ auth.cognito-idp.eusc-de-east-1.on.amazonwebservices barsy cloudns deuxfleurs directwp dnshome jelastic.dogado prvw spdns transfer-webapp.eusc-de-east-1.on.amazonwebservices |
eurovision @ |
eus @ user.party |
events @ co koobin |
exchange @ |
expert @ |
exposed @ |
express @ |
extraspace @ |
fage @ |
fail @ |
fairwinds @ |
faith @ |
family @ |
fan @ mkm |
fans @ |
farm @ |
farmers @ |
fashion @ |
fast @ space view |
fedex @ |
feedback @ |
ferrari @ |
ferrero @ |
fi 123kotisivu @ aland dy fi.cloudplatform iki kapsi myspreadshop xn--hkkinen-5wa |
fidelity @ |
fido @ |
film @ |
final @ |
finance @ |
financial @ co |
fire @ |
firestone @ |
firmdale @ |
fish @ |
fishing @ |
fit @ |
fitness @ |
fj @ ac biz com edu gov id info mil name net org pro |
fk *@ |
flickr @ |
flights @ |
flir @ |
florist @ |
flowers @ |
fly @ |
fm *user @ com edu net org radio |
fo @ co com |
foo @ |
food @ |
football @ |
ford @ |
forex @ |
forsale @ |
forum @ |
foundation @ |
fox @ |
fr 123siteweb @ aeroport asso avocat avoues cci chambagri chirurgiens-dentistes chirurgiens-dentistes-en-france com dedibox experts-comptables fbx-os fbxos freebox-os freeboxos goupile gouv greta huissier-justice kdns medecin myspreadshop nom notaires on-web pharmacien port prd tm veterinaire ynh |
free @ xport |
fresenius @ |
frl @ |
frogans @ |
frontier @ |
ftr @ |
fujitsu @ |
fun @ ms vicp yicp zicp |
fund @ |
furniture @ |
futbol @ |
fyi @ |
ga @ |
gal @ |
gallery @ |
gallo @ |
gallup @ |
game @ |
games @ pley sheezy |
gap @ |
garden @ |
gay @ pages |
gb @ |
gbiz @ |
gd @ edu gov |
gdn @ cnpy |
ge @ com cyb ddns edu gov llc net online org pvt school tnx |
gea @ |
gent @ |
genting @ |
george @ |
gf @ |
gg *at.ply @ botdash co d6.ply daemon.panel kaas net org panel stackit |
ggee @ |
gh @ biz com edu gov mil net org |
gi @ com edu gov ltd mod org |
gift @ |
gifts @ |
gives @ |
giving @ |
gl @ co com edu net org |
glass @ |
gle @ |
global @ appwrite |
globo @ |
gm @ |
gmail @ |
gmbh @ |
gmo @ |
gmx @ |
gn @ ac com edu gov net org |
godaddy @ |
gold @ |
goldpoint @ |
golf @ |
goodyear @ |
goog *usercontent @ cloud translate |
google @ |
gop @ |
got @ |
gov @ |
gp @ asso com edu mobi net org |
gq @ |
gr @ barsy com edu gov net org simplesite |
grainger @ |
graphics @ |
gratis @ |
green @ |
gripe @ |
grocery @ |
group @ discourse |
gs @ |
gt @ com edu gob ind mil net org |
gu @ com edu gov guam info net org web |
gucci @ |
guge @ |
guide @ |
guitars @ |
guru @ |
gw @ nx |
gy @ co com edu gov net org |
hair @ |
hamburg @ |
hangout @ |
haus @ |
hbo @ |
hdfc @ |
hdfcbank @ |
health @ hra |
healthcare @ |
help @ |
here @ |
hermes @ |
hiphop @ |
hisamitsu @ |
hitachi @ |
hiv @ |
hk @ com edu gov idv inc ltd net org xn--55qx5d xn--ciqpn xn--gmq050i xn--gmqw5a xn--io0a7i xn--lcvr32d xn--mk0axi xn--mxtq1m xn--od0alg xn--od0aq3b xn--tn0ag xn--uc0atv xn--uc0ay4a xn--wcvs22d xn--zf0avx |
hkt @ |
hm @ |
hn @ com edu gob mil net org |
hockey @ |
holdings @ |
holiday @ |
homedepot @ |
homegoods @ |
homes @ |
homesense @ |
honda @ |
horse @ |
hospital @ |
host @ app.amba bolt cdn.amba cloudaccess easypanel emergent fastvps fn.amba freesite gadget go.amba half iserv jele lifedb myfast tempurl voati wp2 wpmudev xport |
hosting @ opencraft |
hot @ |
hotel @ |
hotels @ |
hotmail @ |
house @ |
how @ |
hr @ com from iz name shop.brendly |
hsbc @ |
ht @ adult art asso com coop edu firm gouv info med net org perso pol pro rel rt shop |
hu 2000 @ agrar bolt casino city co erotica erotika film forum games hotel info ingatlan jogasz konyvelo lakas media news org priv reklam sex shop sport suli szex tm tozsde utazas video |
hughes @ |
hyatt @ |
hyundai @ |
ibm @ |
icbc @ |
ice @ |
icu @ |
id @ ac ai biz co desa e go kop mil my net or ponpes sch web xn--9tfky zone |
ie @ gov myspreadshop |
ieee @ |
ifm @ |
ikano @ |
il @ ac co gov idf k12 muni mytabit.co net org ravpage.co tabitorder.co |
im @ ac co com ltd.co net org plc.co tt tv |
imamat @ |
imdb @ |
immo @ |
immobilien @ |
in 5g 6g @ ac aero ai alumni am bank barsy bihar biz business ca cloudns cn co com coop cs delhi dr edu er fin firm gen gov gujarat ind indevs info int internet io me mil net nic org pg post pro res school supabase travel tv ub uk up us web |
inc @ |
industries @ |
infiniti @ |
info @ barrel-of-knowledge barrell-of-knowledge barsy cloudns dnsupdate dvrcam dynamic-dns dyndns for-our forumz groks-the groks-this here-for-more ilovecollege knowsitall mayfirst mittwald mittwaldserver no-ip nsupdate selfip typo3server v-info webhop |
ing @ lumi |
ink @ |
institute @ |
insurance @ |
insure @ |
int @ eu |
international @ |
intuit @ |
investments @ |
io *azurecontainer *moonscale *on-k3s *on-rio *raw.icp0 *raw.icp1 *s.brave *stolos *sys.qcx 2038 @ ap.ngrok apigee apps.lair au.ngrok b-data barsy basicserver beagleboard bitbucket bluebite boxfuse brave browsersafetymark bubbleapps cdn.bubble cleverapps client.scrypted cloudbeesusercontent co com ctfd cust.dev.thingdust cust.disrec.thingdust cust.prod.thingdust cust.testing.thingdust darklang dedyn definima devices.resinstaging drive-platform dyndns.dappnode editorx edu edugit eu.ngrok fh-muenster gitbook github gitlab gov hasura-app here-apps hostyhosting hypernode icp0 icp1 id.forgerock in.ngrok is.here jele jp.ngrok keenetic kiloapps kleap loginline lolipop mailerpage mil mo-siemens mock.pstmn musician myaddr myrdbx net ngrok nom org paas.beebyte pantheonsite pstmn qcx qoto qzz readthedocs reservd.dev.thingdust reservd.disrec.thingdust reservd.testing.thingdust resindevice sa.ngrok sandcats sekd1.beebyteapp site.rb-hosting stage.nodeart subscribepage telebit terramind tickets us.ngrok utwente vaporcloud virtualserver webflow webflowtest webthings wixstudio wz |
ipiranga @ |
iq @ com edu gov mil net org |
ir @ ac arvanedge co gov id net org sch vistablog xn--mgba3a4f16a xn--mgba3a4fra |
irish @ |
is @ |
ismaili @ |
ist @ |
istanbul @ |
it 123homepage 16-b 32-b 64-b @ abr abruzzo ag agrigento al alessandria alto-adige altoadige an ancona andria-barletta-trani andria-trani-barletta andriabarlettatrani andriatranibarletta ao aosta aosta-valley aostavalley aoste ap aq ar arezzo ascoli-piceno ascolipiceno asti at av avellino ba balsan balsan-sudtirol balsan-suedtirol bari barletta-trani-andria barlettatraniandria bas basilicata belluno benevento bergamo bg bi biella bl bn bo bologna bolzano bolzano-altoadige bozen bozen-sudtirol bozen-suedtirol br brescia brindisi bs bt bulsan bulsan-sudtirol bulsan-suedtirol bz ca cagliari cal calabria caltanissetta cam campania campidano-medio campidanomedio campobasso carbonia-iglesias carboniaiglesias carrara-massa carraramassa caserta catania catanzaro cb ce cesena-forli cesenaforli ch chieti ci cl cn co como cosenza cr cremona crotone cs ct cuneo cz dell-ogliastra dellogliastra dnshome edu emilia-romagna emiliaromagna emr en enna fc fe fermo ferrara fg fi firenze florence fm foggia forli-cesena forlicesena fr friuli-v-giulia friuli-ve-giulia friuli-vegiulia friuli-venezia-giulia friuli-veneziagiulia friuli-vgiulia friuliv-giulia friulive-giulia friulivegiulia friulivenezia-giulia friuliveneziagiulia friulivgiulia frosinone fvg ge genoa genova go gorizia gov gr grosseto ibxos iglesias-carbonia iglesiascarbonia iliadboxos im imperia is isernia jc.neen kr la-spezia laquila laspezia latina laz lazio lc le lecce lecco li lig liguria livorno lo lodi lom lombardia lombardy lt lu lucania lucca macerata mantova mar marche massa-carrara massacarrara matera mb mc me medio-campidano mediocampidano messina mi milan milano mn mo modena mol molise monza monza-brianza monza-e-della-brianza monzabrianza monzaebrianza monzaedellabrianza ms mt myspreadshop na naples napoli no novara nu nuoro og ogliastra olbia-tempio olbiatempio or oristano ot pa padova padua palermo parma pavia pc pd pe perugia pesaro-urbino pesarourbino pescara pg pi piacenza piedmont piemonte pisa pistoia pmn pn po pordenone potenza pr prato pt pu pug puglia pv pz ra ragusa ravenna rc re reggio-calabria reggio-emilia reggiocalabria reggioemilia rg ri rieti rimini rm rn ro roma rome rovigo sa salerno sar sardegna sardinia sassari savona si sic sicilia sicily siena siracusa so sondrio sp sr ss su sud-sardegna sudsardegna suedtirol sv syncloud ta taa taranto te tempio-olbia tempioolbia teramo terni tn to torino tos toscana tp tr trani-andria-barletta trani-barletta-andria traniandriabarletta tranibarlettaandria trapani trentin-sud-tirol trentin-sudtirol trentin-sued-tirol trentin-suedtirol trentino trentino-a-adige trentino-aadige trentino-alto-adige trentino-altoadige trentino-s-tirol trentino-stirol trentino-sud-tirol trentino-sudtirol trentino-sued-tirol trentino-suedtirol trentinoa-adige trentinoaadige trentinoalto-adige trentinoaltoadige trentinos-tirol trentinostirol trentinosud-tirol trentinosued-tirol trentinosuedtirol trentinsud-tirol trentinsudtirol trentinsued-tirol trentinsuedtirol trento treviso trieste ts turin tuscany tv ud udine umb umbria urbino-pesaro urbinopesaro va val-d-aosta val-daosta vald-aosta valle-aosta valle-d-aosta valle-daosta valleaosta valled-aosta valledaosta vallee-aoste vallee-d-aoste valleeaoste valleedaoste vao varese vb vc vda ve ven veneto venezia venice verbania verbano-cusio-ossola vercelli verona vi vibo-valentia vibovalentia vicenza viterbo vr vs vt vv xn--balsan-sdtirol-nsb xn--bozen-sdtirol-2ob xn--bulsan-sdtirol-nsb xn--cesena-forl-mcb xn--cesenaforl-i8a xn--forl-cesena-fcb xn--forlcesena-c8a xn--sdtirol-n2a xn--trentin-sd-tirol-rzb xn--trentin-sdtirol-7vb xn--trentino-sd-tirol-c3b xn--trentino-sdtirol-szb xn--trentinosd-tirol-rzb xn--trentinosdtirol-7vb xn--trentinsd-tirol-6vb xn--trentinsdtirol-nsb xn--valle-aoste-ebb xn--valle-d-aoste-ehb xn--valleaoste-e7a xn--valledaoste-ebb |
itau @ |
itv @ |
jaguar @ |
java @ |
jcb @ |
je @ co net of org |
jeep @ |
jetzt @ |
jewelry @ |
jio @ |
jll @ |
jm *@ |
jmp @ |
jnj @ |
jo @ agri ai com edu eng fm gov mil net org per phd sch tv |
jobs @ |
joburg @ |
jot @ |
joy @ |
jp !city.kawasaki !city.kitakyushu !city.kobe !city.nagoya !city.sapporo !city.sendai !city.yokohama *kawasaki *kitakyushu *kobe *nagoya *sapporo *sendai *yokohama 0am 0g0 0j0 0t0 2-d @ abashiri.hokkaido abeno.osaka abiko.chiba abira.hokkaido abu.yamaguchi ac achi.nagano ad adachi.tokyo aga.niigata agano.niigata agematsu.nagano aguni.okinawa aibetsu.hokkaido aichi aikawa.kanagawa ainan.ehime aioi.hyogo aisai.aichi aisho.shiga aizubange.fukushima aizumi.tokushima aizumisato.fukushima aizuwakamatsu.fukushima akabira.hokkaido akagi.shimane akaiwa.okayama akashi.hyogo aki.kochi akiruno.tokyo akishima.tokyo akita akita.akita akkeshi.hokkaido ako.hyogo akune.kagoshima ama.aichi ama.shimane amagasaki.hyogo amakusa.kumamoto amami.kagoshima ami.ibaraki anamizu.ishikawa anan.nagano anan.tokushima ando.nara angry anjo.aichi annaka.gunma anpachi.gifu aogaki.hyogo aogashima.tokyo aoki.nagano aomori aomori.aomori arai.shizuoka arakawa.saitama arakawa.tokyo arao.kumamoto ariake.saga arida.wakayama aridagawa.wakayama arita.saga asago.hyogo asahi.chiba asahi.ibaraki asahi.mie asahi.nagano asahi.toyama asahi.yamagata asahikawa.hokkaido asaka.saitama asakawa.fukushima asakuchi.okayama asaminami.hiroshima ashibetsu.hokkaido ashikaga.tochigi ashiya.fukuoka ashiya.hyogo ashoro.hokkaido aso.kumamoto assabu.hokkaido asuke.aichi atami.shizuoka atsugi.kanagawa atsuma.hokkaido awaji.hyogo aya.miyazaki ayabe.kyoto ayagawa.kagawa ayase.kanagawa azumino.nagano babyblue babymilk backdrop bambina bandai.fukushima bando.ibaraki bato.tochigi beppu.oita bibai.hokkaido biei.hokkaido bifuka.hokkaido bihoro.hokkaido biratori.hokkaido bitter bizen.okayama blush bona boo boy boyfriend bungoono.oita bungotakada.oita bunkyo.tokyo but buyshop buzen.fukuoka candypop capoo catfood cheap chiba chicappa chichibu.saitama chigasaki.kanagawa chihayaakasaka.osaka chijiwa.nagasaki chikugo.fukuoka chikuho.fukuoka chikuhoku.nagano chikujo.fukuoka chikuma.nagano chikusei.ibaraki chikushino.fukuoka chikuzen.fukuoka chillout chino.nagano chippubetsu.hokkaido chips chiryu.aichi chita.aichi chitose.hokkaido chiyoda.gunma chiyoda.tokyo chizu.tottori chofu.tokyo chonan.chiba chosei.chiba choshi.chiba chowder choyo.kumamoto chu chuo.chiba chuo.fukuoka chuo.osaka chuo.tokyo chuo.yamanashi ciao co cocotte coolblog cranky crap cutegirl daa daigo.ibaraki daisen.akita daito.osaka daiwa.hiroshima date.fukushima date.hokkaido daynight dazaifu.fukuoka deca deci digick doshi.yamanashi ebetsu.hokkaido ebina.kanagawa ebino.miyazaki echizen.fukui ed edogawa.tokyo eek egoism ehime eiheiji.fukui embetsu.hokkaido ena.gifu eniwa.hokkaido erimo.hokkaido esan.hokkaido esashi.hokkaido etajima.hiroshima fakefur fashionstore fem flier flop floppy fool frenchkiss fuchu.hiroshima fuchu.tokyo fuchu.toyama fudai.iwate fuefuki.yamanashi fuji.shizuoka fujieda.shizuoka fujiidera.osaka fujikawa.shizuoka fujikawa.yamanashi fujikawaguchiko.yamanashi fujimi.nagano fujimi.saitama fujimino.saitama fujinomiya.shizuoka fujioka.gunma fujisato.akita fujisawa.iwate fujisawa.kanagawa fujishiro.ibaraki fujiyoshida.yamanashi fukagawa.hokkaido fukaya.saitama fukuchi.fukuoka fukuchiyama.kyoto fukudomi.saga fukui fukui.fukui fukumitsu.toyama fukuoka fukuroi.shizuoka fukusaki.hyogo fukushima fukushima.fukushima fukushima.hokkaido fukuyama.hiroshima funabashi.chiba funagata.yamagata funahashi.toyama furano.hokkaido furubira.hokkaido furudono.fukushima furukawa.miyagi fuso.aichi fussa.tokyo futaba.fukushima futsu.nagasaki futtsu.chiba gamagori.aichi gamo.shiga gehirn.ne geisei.kochi genkai.saga gifu gifu.gifu ginan.gifu ginowan.okinawa ginoza.okinawa girlfriend girly gloomy go gobo.wakayama godo.gifu gojome.akita gokase.miyazaki gonna gonohe.aomori gose.nara gosen.niigata goshiki.hyogo gotemba.shizuoka goto.nagasaki gotsu.shimane gr greater gujo.gifu gunma gushikami.okinawa gyokuto.kumamoto habikino.osaka haboro.hokkaido hacca hachijo.tokyo hachinohe.aomori hachioji.tokyo hachirogata.akita hadano.kanagawa haebaru.okinawa haga.tochigi hagi.yamaguchi haibara.shizuoka hakata.fukuoka hakodate.hokkaido hakone.kanagawa hakuba.nagano hakui.ishikawa hakusan.ishikawa halfmoon hamada.shimane hamamatsu.shizuoka hamatama.saga hamatonbetsu.hokkaido hamura.tokyo hanamaki.iwate hanamigawa.chiba hanawa.fukushima handa.aichi handcrafted hannan.osaka hanno.saitama hanyu.saitama happou.akita hara.nagano harima.hyogo hasama.oita hasami.nagasaki hashikami.aomori hashima.gifu hashimoto.wakayama hasuda.saitama hateblo hatenablog hatenadiary hatogaya.saitama hatoyama.saitama hatsukaichi.hiroshima hayakawa.yamanashi hayashima.okayama hazu.aichi heavy heguri.nara hekinan.aichi her hichiso.gifu hida.gifu hidaka.hokkaido hidaka.kochi hidaka.saitama hidaka.wakayama higashi.fukuoka higashi.fukushima higashi.okinawa higashiagatsuma.gunma higashichichibu.saitama higashihiroshima.hiroshima higashiizu.shizuoka higashiizumo.shimane higashikagawa.kagawa higashikagura.hokkaido higashikawa.hokkaido higashikurume.tokyo higashimatsushima.miyagi higashimatsuyama.saitama higashimurayama.tokyo higashinaruse.akita higashine.yamagata higashiomi.shiga higashiosaka.osaka higashishirakawa.gifu higashisumiyoshi.osaka higashitsuno.kochi higashiura.aichi higashiyama.kyoto higashiyamato.tokyo higashiyodogawa.osaka higashiyoshino.nara hiho hiji.oita hikari.yamaguchi hikawa.shimane hikimi.shimane hikone.shiga himeji.hyogo himeshima.oita himi.toyama hino.tokyo hino.tottori hinode.tokyo hinohara.tokyo hioki.kagoshima hippy hirado.nagasaki hiraizumi.iwate hirakata.osaka hiranai.aomori hirara.okinawa hirata.fukushima hiratsuka.kanagawa hiraya.nagano hirogawa.wakayama hirokawa.fukuoka hirono.fukushima hirono.iwate hiroo.hokkaido hirosaki.aomori hiroshima hisayama.fukuoka hita.oita hitachi.ibaraki hitachinaka.ibaraki hitachiomiya.ibaraki hitachiota.ibaraki hizen.saga hofu.yamaguchi hokkaido hokuryu.hokkaido hokuto.hokkaido hokuto.yamanashi holy honai.ehime honbetsu.hokkaido hongo.hiroshima honjo.akita honjo.saitama honjyo.akita horokanai.hokkaido horonobe.hokkaido hungry hyogo hyuga.miyazaki ibara.okayama ibaraki ibaraki.ibaraki ibaraki.osaka ibigawa.gifu ichiba.tokushima ichihara.chiba ichikai.tochigi ichikawa.chiba ichikawa.hyogo ichikawamisato.yamanashi ichinohe.iwate ichinomiya.aichi ichinomiya.chiba ichinoseki.iwate icurus ide.kyoto iheya.okinawa iida.nagano iide.yamagata iijima.nagano iitate.fukushima iiyama.nagano iizuka.fukuoka iizuna.nagano ikaruga.nara ikata.ehime ikawa.akita ikeda.fukui ikeda.gifu ikeda.hokkaido ikeda.nagano ikeda.osaka iki.nagasaki ikoma.nara ikusaka.nagano imabari.ehime imakane.hokkaido imari.saga imizu.toyama ina.ibaraki ina.nagano ina.saitama inabe.mie inagawa.hyogo inagi.tokyo inami.toyama inami.wakayama inashiki.ibaraki inatsuki.fukuoka inawashiro.fukushima inazawa.aichi ine.kyoto ino.kochi inuyama.aichi inzai.chiba iruma.saitama isa.kagoshima isahaya.nagasaki ise.mie isehara.kanagawa isen.kagoshima isesaki.gunma ishigaki.okinawa ishikari.hokkaido ishikawa ishikawa.fukushima ishikawa.okinawa ishinomaki.miyagi isshiki.aichi isumi.chiba itabashi.tokyo itako.ibaraki itakura.gunma itami.hyogo itano.tokushima itayanagi.aomori itigo ito.shizuoka itoigawa.niigata itoman.okinawa ivory.ne iwade.wakayama iwafune.tochigi iwaizumi.iwate iwaki.fukushima iwakuni.yamaguchi iwakura.aichi iwama.ibaraki iwamizawa.hokkaido iwanai.hokkaido iwanuma.miyagi iwata.shizuoka iwate iwate.iwate iwatsuki.saitama iyo.ehime izena.okinawa izu.shizuoka izumi.kagoshima izumi.osaka izumiotsu.osaka izumisano.osaka izumizaki.fukushima izumo.shimane izumozaki.niigata izunokuni.shizuoka jeez jellybean jinsekikogen.hiroshima joboji.iwate joetsu.niigata johana.toyama joso.ibaraki joyo.kyoto kadena.okinawa kadogawa.miyazaki kadoma.osaka kaga.ishikawa kagami.kochi kagamiishi.fukushima kagamino.okayama kagawa kagoshima kagoshima.kagoshima kaho.fukuoka kahoku.ishikawa kahoku.yamagata kai.yamanashi kainan.tokushima kainan.wakayama kaisei.kanagawa kaita.hiroshima kaizuka.osaka kakamigahara.gifu kakegawa.shizuoka kakinoki.shimane kakogawa.hyogo kakuda.miyagi kamagaya.chiba kamaishi.iwate kamakura.kanagawa kameoka.kyoto kameyama.mie kami.kochi kami.miyagi kamiamakusa.kumamoto kamifurano.hokkaido kamigori.hyogo kamiichi.toyama kamiizumi.saitama kamijima.ehime kamikawa.hokkaido kamikawa.hyogo kamikawa.saitama kamikitayama.nara kamikoani.akita kamimine.saga kaminokawa.tochigi kaminoyama.yamagata kamioka.akita kamisato.saitama kamishihoro.hokkaido kamisu.ibaraki kamisunagawa.hokkaido kamitonda.wakayama kamitsue.oita kamo.kyoto kamo.niigata kamoenai.hokkaido kamogawa.chiba kanagawa kanan.osaka kanazawa.ishikawa kanegasaki.iwate kaneyama.fukushima kaneyama.yamagata kani.gifu kanie.aichi kanmaki.nara kanna.gunma kannami.shizuoka kanonji.kagawa kanoya.kagoshima kanra.gunma kanuma.tochigi kanzaki.saga karasuyama.tochigi karatsu.saga kariwa.niigata kariya.aichi karuizawa.nagano karumai.iwate kasahara.gifu kasai.hyogo kasama.ibaraki kasamatsu.gifu kasaoka.okayama kashiba.nara kashihara.nara kashima.ibaraki kashima.saga kashiwa.chiba kashiwara.osaka kashiwazaki.niigata kasuga.fukuoka kasuga.hyogo kasugai.aichi kasukabe.saitama kasumigaura.ibaraki kasuya.fukuoka katagami.akita katano.osaka katashina.gunma katori.chiba katsuragi.nara katsuragi.wakayama katsushika.tokyo katsuura.chiba katsuyama.fukui kawaba.gunma kawachinagano.osaka kawagoe.mie kawagoe.saitama kawaguchi.saitama kawahara.tottori kawai.iwate kawai.nara kawaiishop kawajima.saitama kawakami.nagano kawakami.nara kawakita.ishikawa kawamata.fukushima kawaminami.miyazaki kawanabe.kagoshima kawanehon.shizuoka kawanishi.hyogo kawanishi.nara kawanishi.yamagata kawara.fukuoka kawasaki.miyagi kawatana.nagasaki kawaue.gifu kawazu.shizuoka kayabe.hokkaido kazo.saitama kazuno.akita keisen.fukuoka kembuchi.hokkaido kibichuo.okayama kiho.mie kihoku.ehime kijo.miyazaki kikirara kikonai.hokkaido kikuchi.kumamoto kikugawa.shizuoka kill kilo kimino.wakayama kimitsu.chiba kimobetsu.hokkaido kin.okinawa kinko.kagoshima kinokawa.wakayama kira.aichi kiryu.gunma kisarazu.chiba kishiwada.osaka kiso.nagano kisofukushima.nagano kisosaki.mie kita.kyoto kita.osaka kita.tokyo kitaaiki.nagano kitaakita.akita kitadaito.okinawa kitagata.gifu kitagata.saga kitagawa.kochi kitagawa.miyazaki kitahata.saga kitahiroshima.hokkaido kitakami.iwate kitakata.fukushima kitakata.miyazaki kitami.hokkaido kitamoto.saitama kitanakagusuku.okinawa kitashiobara.fukushima kitaura.miyazaki kitayama.wakayama kiwa.mie kiyama.saga kiyokawa.kanagawa kiyosato.hokkaido kiyose.tokyo kiyosu.aichi kizu.kyoto kobayashi.miyazaki kochi kochi.kochi kodaira.tokyo kofu.yamanashi koga.fukuoka koga.ibaraki koganei.tokyo koge.tottori koka.shiga kokonoe.oita kokubunji.tokyo komae.tokyo komagane.nagano komaki.aichi komatsu.ishikawa komatsushima.tokushima komono.mie komoro.nagano konan.aichi konan.shiga koori.fukushima koriyama.fukushima koryo.nara kosai.shizuoka kosaka.akita kosei.shiga koshigaya.saitama koshimizu.hokkaido koshu.yamanashi kosuge.yamanashi kota.aichi koto.shiga koto.tokyo kotohira.kagawa kotoura.tottori kouhoku.saga kounosu.saitama kouyama.kagoshima kouzushima.tokyo koya.wakayama koza.wakayama kozagawa.wakayama kozaki.chiba kuchinotsu.nagasaki kudamatsu.yamaguchi kudoyama.wakayama kui.hiroshima kuji.iwate kuju.oita kujukuri.chiba kuki.saitama kumagaya.saitama kumakogen.ehime kumamoto kumamoto.kumamoto kumano.hiroshima kumano.mie kumatori.osaka kumejima.okinawa kumenan.okayama kumiyama.kyoto kunigami.okinawa kunimi.fukushima kunisaki.oita kunitachi.tokyo kunitomi.miyazaki kunneppu.hokkaido kunohe.iwate kurashiki.okayama kurate.fukuoka kure.hiroshima kuriyama.hokkaido kurobe.toyama kurogi.fukuoka kuroishi.aomori kuroiso.tochigi kuromatsunai.hokkaido kuron kurotaki.nara kurume.fukuoka kusatsu.gunma kusatsu.shiga kushima.miyazaki kushimoto.wakayama kushiro.hokkaido kusu.oita kutchan.hokkaido kuwana.mie kuzumaki.iwate kyonan.chiba kyotamba.kyoto kyotanabe.kyoto kyotango.kyoto kyoto kyowa.akita kyowa.hokkaido kyuragi.saga lg littlestar lolipopmc lolitapunk lomo lovepop lovesick machida.tokyo maebashi.gunma maibara.shiga mail-box.ne main maizuru.kyoto makinohara.shizuoka makurazaki.kagoshima mamurogawa.yamagata maniwa.okayama manno.kagawa marugame.kagawa marumori.miyagi masaki.ehime mashike.hokkaido mashiki.kumamoto mashiko.tochigi masuda.shimane matrix matsubara.osaka matsubushi.saitama matsuda.kanagawa matsudo.chiba matsue.shimane matsukawa.nagano matsumae.hokkaido matsumoto.kagoshima matsumoto.nagano matsuno.ehime matsusaka.mie matsushige.tokushima matsushima.miyagi matsuura.nagasaki matsuyama.ehime matsuzaki.shizuoka meguro.tokyo meiwa.gunma meiwa.mie miasa.nagano mibu.tochigi midori.chiba midori.gunma mie mifune.kumamoto mihama.aichi mihama.chiba mihama.fukui mihama.mie mihama.wakayama mihara.hiroshima mihara.kochi miharu.fukushima miho.ibaraki mikasa.hokkaido mikawa.yamagata miki.hyogo mima.tokushima mimata.miyazaki mimoza minakami.gunma minamata.kumamoto minami-alps.yamanashi minami.fukuoka minami.kyoto minami.tokushima minamiaiki.nagano minamiashigara.kanagawa minamiawaji.hyogo minamiboso.chiba minamidaito.okinawa minamiechizen.fukui minamifurano.hokkaido minamiise.mie minamiizu.shizuoka minamimaki.nagano minamiminowa.nagano minamioguni.kumamoto minamisanriku.miyagi minamitane.kagoshima minamiuonuma.niigata minamiyamashiro.kyoto minano.saitama minato.osaka minato.tokyo mino.gifu minobu.yamanashi minoh.osaka minokamo.gifu minowa.nagano mints.ne misaki.okayama misaki.osaka misasa.tottori misato.akita misato.miyagi misato.saitama misato.shimane misato.wakayama misawa.aomori mishima.fukushima mishima.shizuoka misugi.mie mitaka.tokyo mitake.gifu mitane.akita mito.ibaraki mitou.yamaguchi mitoyo.kagawa mitsue.nara mitsuke.niigata miura.kanagawa miyada.nagano miyagi miyake.nara miyako.fukuoka miyako.iwate miyakonojo.miyazaki miyama.fukuoka miyama.mie miyashiro.saitama miyawaka.fukuoka miyazaki miyazaki.miyazaki miyazu.kyoto miyoshi.aichi miyoshi.hiroshima miyoshi.saitama miyoshi.tokushima miyota.nagano mizuho.tokyo mizumaki.fukuoka mizunami.gifu mizusawa.iwate mobara.chiba mochizuki.nagano mods moka.tochigi mokuren.ne mombetsu.hokkaido mond mongolian moo moriguchi.osaka morimachi.shizuoka morioka.iwate moriya.ibaraki moriyama.shiga moriyoshi.akita morotsuka.miyazaki moroyama.saitama moseushi.hokkaido motegi.tochigi motobu.okinawa motosu.gifu motoyama.kochi mugi.tokushima muika.niigata mukawa.hokkaido muko.kyoto munakata.fukuoka murakami.niigata murata.miyagi murayama.yamagata muroran.hokkaido muroto.kochi musashimurayama.tokyo musashino.tokyo mutsu.aomori mutsuzawa.chiba mydns myoko.niigata nabari.mie nachikatsuura.wakayama nagahama.shiga nagai.yamagata nagano nagano.nagano naganohara.gunma nagaoka.niigata nagaokakyo.kyoto nagara.chiba nagareyama.chiba nagasaki nagasaki.nagasaki nagasu.kumamoto nagato.yamaguchi nagatoro.saitama nagawa.nagano nagi.okayama nagiso.nagano nago.okinawa naha.okinawa nahari.kochi naie.hokkaido naka.hiroshima naka.ibaraki nakadomari.aomori nakagawa.fukuoka nakagawa.hokkaido nakagawa.nagano nakagawa.tokushima nakagusuku.okinawa nakagyo.kyoto nakai.kanagawa nakama.fukuoka nakamichi.yamanashi nakamura.kochi nakaniikawa.toyama nakano.nagano nakano.tokyo nakanojo.gunma nakanoto.ishikawa nakasatsunai.hokkaido nakatane.kagoshima nakatombetsu.hokkaido nakatsugawa.gifu nakayama.yamagata nakijin.okinawa namaste namegata.ibaraki namegawa.saitama namerikawa.toyama namie.fukushima namikata.ehime nanae.hokkaido nanao.ishikawa nanbu.tottori nanbu.yamanashi nango.fukushima nanjo.okinawa nankoku.kochi nanmoku.gunma nanporo.hokkaido nantan.kyoto nanto.toyama nanyo.yamagata naoshima.kagawa nara nara.nara narashino.chiba narita.chiba narusawa.yamanashi naruto.tokushima nasu.tochigi nasushiobara.tochigi natori.miyagi nayoro.hokkaido ne nemuro.hokkaido nerima.tokyo netgamers neyagawa.osaka nichinan.miyazaki nichinan.tottori niigata niigata.niigata niihama.ehime niikappu.hokkaido niimi.okayama niiza.saitama nikaho.akita niki.hokkaido nikita nikko.tochigi ninohe.iwate ninomiya.kanagawa nirasaki.yamanashi nishi.fukuoka nishi.osaka nishiaizu.fukushima nishiarita.saga nishiawakura.okayama nishiazai.shiga nishigo.fukushima nishihara.kumamoto nishihara.okinawa nishiizu.shizuoka nishikata.tochigi nishikatsura.yamanashi nishikawa.yamagata nishimera.miyazaki nishinomiya.hyogo nishinoomote.kagoshima nishinoshima.shimane nishio.aichi nishiokoppe.hokkaido nishitosa.kochi nishiwaki.hyogo nisshin.aichi niyodogawa.kochi nobeoka.miyazaki noboribetsu.hokkaido nobushi noda.chiba noda.iwate nogata.fukuoka nogi.tochigi noheji.aomori nomi.ishikawa nonoichi.ishikawa noor nose.osaka nosegawa.nara noshiro.akita noto.ishikawa notogawa.shiga nozawaonsen.nagano numata.gunma numata.hokkaido numazu.shizuoka nyanta nyuzen.toyama o0o0 oamishirasato.chiba oarai.ibaraki obama.fukui obama.nagasaki obanazawa.yamagata obihiro.hokkaido obira.hokkaido obu.aichi obuse.nagano ochi.kochi odate.akita odawara.kanagawa oe.yamagata ofunato.iwate oga.akita ogaki.gifu ogano.saitama ogasawara.tokyo ogata.akita ogawa.ibaraki ogawa.nagano ogawa.saitama ogawara.miyagi ogi.saga ogimi.okinawa ogori.fukuoka ogose.saitama oguchi.aichi oguni.kumamoto oguni.yamagata oharu.aichi ohda.shimane ohi.fukui ohira.miyagi ohira.tochigi ohkura.yamagata ohtawara.tochigi oi.kanagawa oirase.aomori oishida.yamagata oiso.kanagawa oita oita.oita oizumi.gunma oji.nara ojiya.niigata okagaki.fukuoka okawa.fukuoka okawa.kochi okaya.nagano okayama okayama.okayama okazaki.aichi okegawa.saitama oketo.hokkaido oki.fukuoka okinawa okinawa.okinawa okinoshima.shimane okoppe.hokkaido okuizumo.shimane okuma.fukushima okutama.tokyo omachi.nagano omachi.saga omaezaki.shizuoka ome.tokyo omi.nagano omi.niigata omigawa.chiba omihachiman.shiga omitama.ibaraki omiya.saitama omotego.fukushima omura.nagasaki omuta.fukuoka onagawa.miyagi onga.fukuoka onjuku.chiba onna.okinawa ono.fukui ono.fukushima ono.hyogo onojo.fukuoka onomichi.hiroshima ookuwa.nagano oops ooshika.nagano opal.ne or ora.gunma osaka osakasayama.osaka osaki.miyagi osakikamijima.hiroshima oseto.nagasaki oshima.tokyo oshima.yamaguchi oshino.yamanashi oshu.iwate ota.gunma ota.tokyo otake.hiroshima otaki.chiba otaki.nagano otaki.saitama otama.fukushima otari.nagano otaru.hokkaido oto.fukuoka otobe.hokkaido otofuke.hokkaido otoineppu.hokkaido otoyo.kochi otsu.shiga otsuchi.iwate otsuki.kochi otsuki.yamanashi ouchi.saga ouda.nara oumu.hokkaido owani.aomori owariasahi.aichi oyabe.toyama oyama.tochigi oyamazaki.kyoto oyodo.nara ozora.hokkaido ozu.ehime ozu.kumamoto parallel parasite pecori peewee penne pepper perma pgw pigboat pinoko pippu.hokkaido punyu pupu pussycat pya raindrop rankoshi.hokkaido ranzan.saitama rdy readymade rebun.hokkaido rgr rifu.miyagi rikubetsu.hokkaido rikuzentakata.iwate rishiri.hokkaido rishirifuji.hokkaido ritto.shiga rokunohe.aomori rs.webaccel rulez ryokami.saitama ryugasaki.ibaraki ryuoh.shiga s3.isk01.sakurastorage s3.isk02.sakurastorage sabae.fukui sadist sado.niigata saga saga.saga sagae.yamagata sagamihara.kanagawa saigawa.fukuoka saijo.ehime saikai.nagasaki saiki.oita saitama saitama.saitama saito.miyazaki saka.hiroshima sakado.saitama sakae.chiba sakae.nagano sakahogi.gifu sakai.fukui sakai.ibaraki sakai.osaka sakaiminato.tottori sakaki.nagano sakata.yamagata sakawa.kochi sakegawa.yamagata saku.nagano sakuho.nagano sakura.chiba sakura.ne sakura.tochigi sakuragawa.ibaraki sakurai.nara sakyo.kyoto saloon samegawa.fukushima samukawa.kanagawa sanagochi.tokushima sanda.hyogo sango.nara sanjo.niigata sannan.hyogo sannohe.aomori sano.tochigi sanuki.kagawa saroma.hokkaido sarufutsu.hokkaido sasaguri.fukuoka sasayama.hyogo sasebo.nagasaki satosho.okayama satsumasendai.kagoshima satte.saitama sayama.osaka sayama.saitama sayo.hyogo sblo schoolbus secret seihi.nagasaki seika.kyoto seiro.niigata seirou.niigata seiyo.ehime seki.gifu sekigahara.gifu sekikawa.niigata semboku.akita semine.miyagi sennan.osaka sera.hiroshima seranishi.hiroshima setagaya.tokyo seto.aichi setouchi.okayama settsu.osaka shakotan.hokkaido shari.hokkaido shibata.miyagi shibata.niigata shibecha.hokkaido shibetsu.hokkaido shibukawa.gunma shibuya.tokyo shichikashuku.miyagi shichinohe.aomori shiga shiiba.miyazaki shijonawate.osaka shika.ishikawa shikabe.hokkaido shikama.miyagi shikaoi.hokkaido shikatsu.aichi shiki.saitama shikokuchuo.ehime shima.mie shimabara.nagasaki shimada.shizuoka shimamaki.hokkaido shimamoto.osaka shimane shimane.shimane shimizu.hokkaido shimizu.shizuoka shimoda.shizuoka shimodate.ibaraki shimofusa.chiba shimogo.fukushima shimoichi.nara shimoji.okinawa shimokawa.hokkaido shimokitayama.nara shimonita.gunma shimonoseki.yamaguchi shimosuwa.nagano shimotsuke.tochigi shimotsuma.ibaraki shinagawa.tokyo shinanomachi.nagano shingo.aomori shingu.fukuoka shingu.hyogo shingu.wakayama shinichi.hiroshima shinjo.nara shinjo.okayama shinjo.yamagata shinjuku.tokyo shinkamigoto.nagasaki shinonsen.hyogo shinshinotsu.hokkaido shinshiro.aichi shinto.gunma shintoku.hokkaido shintomi.miyazaki shinyoshitomi.fukuoka shiogama.miyagi shiojiri.nagano shioya.tochigi shirahama.wakayama shirakawa.fukushima shirakawa.gifu shirako.chiba shiranuka.hokkaido shiraoi.hokkaido shiraoka.saitama shirataka.yamagata shiriuchi.hokkaido shiroi.chiba shiroishi.miyagi shiroishi.saga shirosato.ibaraki shishikui.tokushima shiso.hyogo shisui.chiba shitara.aichi shiwa.iwate shizukuishi.iwate shizuoka shizuoka.shizuoka shobara.hiroshima shonai.fukuoka shonai.yamagata shoo.okayama showa.fukushima showa.gunma showa.yamanashi shunan.yamaguchi skr sobetsu.hokkaido sodegaura.chiba soeda.fukuoka soja.okayama soka.saitama soma.fukushima soni.nara soo.kagoshima sosa.chiba sowa.ibaraki staba stripper sub sue.fukuoka suginami.tokyo sugito.saitama suifu.ibaraki suita.osaka sukagawa.fukushima sukumo.kochi sumida.tokyo sumita.iwate sumomo.ne sumoto.hyogo sumoto.kumamoto sunagawa.hokkaido sunnyday supersale susaki.kochi susono.shizuoka suwa.nagano suzaka.nagano suzu.ishikawa suzuka.mie tabayama.yamanashi tabuse.yamaguchi tachiarai.fukuoka tachikawa.tokyo tadaoka.osaka tado.mie tadotsu.kagawa tagajo.miyagi tagami.niigata tagawa.fukuoka tahara.aichi taiji.wakayama taiki.hokkaido taiki.mie tainai.niigata taira.toyama taishi.hyogo taishi.osaka taishin.fukushima taito.tokyo taiwa.miyagi tajimi.gifu tajiri.osaka taka.hyogo takagi.nagano takahagi.ibaraki takahama.aichi takahama.fukui takaharu.miyazaki takahashi.okayama takahata.yamagata takaishi.osaka takamatsu.kagawa takamori.kumamoto takamori.nagano takanabe.miyazaki takanezawa.tochigi takaoka.toyama takarazuka.hyogo takasago.hyogo takasaki.gunma takashima.shiga takasu.hokkaido takata.fukuoka takatori.nara takatsuki.osaka takatsuki.shiga takayama.gifu takayama.gunma takayama.nagano takazaki.miyazaki takehara.hiroshima taketa.oita taketomi.okinawa taki.mie takikawa.hokkaido takino.hyogo takinoue.hokkaido takko.aomori tako.chiba taku.saga tama.tokyo tamakawa.fukushima tamaki.mie tamamura.gunma tamano.okayama tamatsukuri.ibaraki tamayu.shimane tamba.hyogo tanabe.kyoto tanabe.wakayama tanagura.fukushima tank tanohata.iwate tara.saga tarama.okinawa tarui.gifu tarumizu.kagoshima tatebayashi.gunma tateshina.nagano tateyama.chiba tateyama.toyama tatsuno.hyogo tatsuno.nagano tawaramoto.nara tendo.yamagata tenei.fukushima tenkawa.nara tenri.nara teshikaga.hokkaido theshop thick toba.mie tobe.ehime tobetsu.hokkaido tobishima.aichi tochigi tochigi.tochigi tochio.niigata toda.saitama toei.aichi toga.toyama togakushi.nagano togane.chiba togitsu.nagasaki togo.aichi togura.nagano tohma.hokkaido tohnosho.chiba toho.fukuoka tokai.aichi tokai.ibaraki tokamachi.niigata tokashiki.okinawa toki.gifu tokigawa.saitama tokoname.aichi tokorozawa.saitama tokushima tokushima.tokushima tokuyama.yamaguchi tokyo tomakomai.hokkaido tomari.hokkaido tome.miyagi tomi.nagano tomigusuku.okinawa tomika.gifu tomioka.gunma tomisato.chiba tomiya.miyagi tomobe.ibaraki tonaki.okinawa tonami.toyama tondabayashi.osaka tone.ibaraki tonkotsu tono.iwate tonosho.kagawa toon.ehime topaz.ne torahime.shiga toride.ibaraki tosa.kochi tosashimizu.kochi toshima.tokyo tosu.saga tottori tottori.tottori towada.aomori toya.hokkaido toyako.hokkaido toyama toyama.toyama toyo.kochi toyoake.aichi toyohashi.aichi toyokawa.aichi toyonaka.osaka toyone.aichi toyono.osaka toyooka.hyogo toyosato.shiga toyota.aichi toyota.yamaguchi toyotomi.hokkaido toyotsu.fukuoka toyoura.hokkaido tozawa.yamagata tsu.mie tsubame.niigata tsubata.ishikawa tsubetsu.hokkaido tsuchiura.ibaraki tsuga.tochigi tsugaru.aomori tsuiki.fukuoka tsukigata.hokkaido tsukiyono.gunma tsukuba.ibaraki tsukui.kanagawa tsukumi.oita tsumagoi.gunma tsunan.niigata tsuno.kochi tsuno.miyazaki tsuru.yamanashi tsuruga.fukui tsurugashima.saitama tsurugi.ishikawa tsuruoka.yamagata tsuruta.aomori tsushima.aichi tsushima.nagasaki tsuwano.shimane tsuyama.okayama ube.yamaguchi uchihara.ibaraki uchiko.ehime uchinada.ishikawa uchinomi.kagawa uda.nara udono.mie ueda.nagano ueno.gunma uenohara.yamanashi uh-oh uji.kyoto ujiie.tochigi ujitawara.kyoto uki.kumamoto ukiha.fukuoka umaji.kochi umi.fukuoka unazuki.toyama under undo unnan.shimane unzen.nagasaki uonuma.niigata uozu.toyama upper urakawa.hokkaido urasoe.okinawa urausu.hokkaido urawa.saitama urayasu.chiba ureshino.mie uruma.okinawa uryu.hokkaido usa.oita user.aseinet.ne user.webaccel usercontent ushiku.ibaraki usui.fukuoka usuki.oita utashinai.hokkaido utazu.kagawa uto.kumamoto utsunomiya.tochigi uwajima.ehime velvet verse versus vivian wada.nagano wajiki.tokushima wajima.ishikawa wakasa.fukui wakasa.tottori wakayama wakayama.wakayama wake.okayama wakkanai.hokkaido wakuya.miyagi wanouchi.gifu warabi.saitama wassamu.hokkaido watarai.mie watari.miyagi watson wazuka.kyoto weblike websozai whitesnow wjg xii xn--0trq7p7nn xn--1ctwo xn--1lqs03n xn--1lqs71d xn--2m4a15e xn--32vp30h xn--4it168d xn--4it797k xn--4pvxs xn--5js045d xn--5rtp49c xn--5rtq34k xn--6btw5a xn--6orx2r xn--7t0a264c xn--8ltr62k xn--8pvr4u xn--c3s14m xn--d5qv7z876c xn--djrs72d6uy xn--djty4k xn--efvn9s xn--ehqz56n xn--elqq16h xn--f6qx53a xn--k7yn95e xn--kbrq7o xn--klt787d xn--kltp7d xn--kltx9a xn--klty5x xn--mkru45i xn--nit225k xn--ntso0iqx3a xn--ntsq17g xn--pssu33l xn--qqqt11m xn--rht27z xn--rht3d xn--rht61e xn--rny31h xn--tor131o xn--uist22h xn--uisz3g xn--uuwu58a xn--vgu402c xn--zbx025d yabu.hyogo yabuki.fukushima yachimata.chiba yachiyo.chiba yachiyo.ibaraki yaese.okinawa yahaba.iwate yahiko.niigata yaita.tochigi yaizu.shizuoka yakage.okayama yakumo.hokkaido yakumo.shimane yamada.fukuoka yamada.iwate yamada.toyama yamaga.kumamoto yamagata yamagata.gifu yamagata.ibaraki yamagata.nagano yamagata.yamagata yamaguchi yamakita.kanagawa yamamoto.miyagi yamanakako.yamanashi yamanashi yamanashi.yamanashi yamanobe.yamagata yamanouchi.nagano yamashina.kyoto yamato.fukushima yamato.kanagawa yamato.kumamoto yamatokoriyama.nara yamatotakada.nara yamatsuri.fukushima yamazoe.nara yame.fukuoka yanagawa.fukuoka yanaizu.fukushima yao.osaka yaotsu.gifu yasaka.nagano yashio.saitama yashiro.hyogo yasu.shiga yasuda.kochi yasugi.shimane yasuoka.nagano yatomi.aichi yatsuka.shimane yatsushiro.kumamoto yawara.ibaraki yawata.kyoto yawatahama.ehime yazu.tottori yoichi.hokkaido yoita.niigata yoka.hyogo yokaichiba.chiba yokawa.hyogo yokkaichi.mie yokoshibahikari.chiba yokosuka.kanagawa yokote.akita yokoze.saitama yomitan.okinawa yonabaru.okinawa yonago.tottori yonaguni.okinawa yonezawa.yamagata yono.saitama yorii.saitama yoro.gifu yoshida.saitama yoshida.shizuoka yoshikawa.saitama yoshimi.saitama yoshino.nara yoshinogari.saga yoshioka.gunma yotsukaido.chiba yuasa.wakayama yufu.oita yugawa.fukushima yugawara.kanagawa yuki.ibaraki yukuhashi.fukuoka yura.wakayama yurihonjo.akita yusuhara.kochi yusui.kagoshima yuu.yamaguchi yuza.yamagata yuzawa.niigata zama.kanagawa zamami.okinawa zao.miyagi zentsuji.kagawa zombie zushi.kanagawa |
jpmorgan @ |
jprs @ |
juegos @ |
kaufen @ |
kddi @ |
ke @ ac co go info me mobi ne or sc |
kerryhotels @ |
kerryproperties @ |
kfh @ |
kg @ ae com edu fj fs gov mil net org tz us xx |
kh @ com edu gov net org |
ki @ biz com edu gov info net org |
kia @ |
kids @ |
kim @ |
kindle @ |
kitchen @ |
kiwi @ |
km @ ass asso com coop edu gouv gov medecin mil nom notaires org pharmaciens prd presse tm veterinaire |
kn @ edu gov net org |
koeln @ |
komatsu @ |
kosher @ |
kp @ com edu gov org rep tra |
kpmg @ |
kpn @ |
kr @ ac ai busan c-om c01 chungbuk chungnam co daegu daejeon eliv-api eliv-cdn eliv-dns es gangwon go gwangju gyeongbuk gyeonggi gyeongnam hs incheon io ipdisk.co it jeju jeonbuk jeonnam kg me mil mmv ms ne or pe re sc seoul ulsan vki zzo |
krd @ co edu |
kred @ |
kuokgroup @ |
kw @ com edu emb gov ind net org |
ky @ com edu net org |
kyoto @ |
kz @ com edu gov jcloud mil net org |
la @ bnr com edu gov info int net org per |
lacaixa @ |
lamborghini @ |
lamer @ |
land @ |
landrover @ |
lanxess @ |
lasalle @ |
lat @ |
latino @ |
latrobe @ |
law @ |
lawyer @ |
lb @ com edu gov net org |
lc @ co com edu gov net org oy |
lds @ |
lease @ |
leclerc @ |
lefrak @ |
legal @ |
lego @ |
lexus @ |
lgbt @ |
li @ |
lidl @ |
life @ |
lifeinsurance @ |
lifestyle @ |
lighting @ |
like @ |
lilly @ |
limited @ |
limo *eth @ |
lincoln @ |
link *dweb *eth *inbrowser @ canva cyon faable frmr ipfs.nftstorage ipfs.storacha ipfs.w3s joinmc keenetic myfritz mypep |
live *ewp @ aem hlx spheron |
living @ |
lk @ ac assn com edu gov grp hotel int ltd net ngo org sch soc web |
llc @ |
llp @ |
loan @ |
loans @ |
locker @ |
locus @ |
lol @ omg |
london @ |
lotte @ |
lotto @ |
love @ |
lpl @ |
lplfinancial @ |
lr @ com edu gov net org |
ls @ ac biz co edu gov info net org sc |
lt @ gov |
ltd @ |
ltda @ |
lu 123website @ |
lundbeck @ |
luxe @ |
luxury @ |
lv @ asn com conf edu gov id mil net org |
ly @ com edu gov id med net org plc sch |
ma @ ac co gov net org press |
madrid @ |
maif @ |
maison @ |
makeup @ |
man @ |
management @ |
mango @ |
map @ |
market @ |
marketing @ |
markets @ |
marriott @ |
marshalls @ |
mattel @ |
mba @ |
mc @ asso tm |
mckinsey @ |
md @ ir |
me @ ac barsy brasilia c66 co craft ddns diskstation dnsfor dscloud edgestack edu filegear filegear-sg gov grok hopto i234 its loginto lohmus mcdir mybox myds net nohost noip opencloud org priv seprox.hooc site.transip soundcast synology tcp4 usercontent vp4 webhop xwx |
med @ |
media @ framer |
meet @ |
melbourne @ |
meme @ |
memorial @ |
men @ |
menu @ barsy barsyonline |
merck @ |
merckmsd @ |
mg @ co com edu gov mil nom org prd |
mh @ |
miami @ |
microsoft @ |
mil @ |
mini @ |
mint @ |
mit @ |
mitsubishi @ |
mk @ com edu gov inf name net org |
ml @ ac art asso com edu gouv gov info inst net org pr presse |
mlb @ |
mls @ |
mm *@ |
mma @ |
mn @ edu gov nyc org |
mo @ com edu gov net org |
mobi @ barsy dscloud |
mobile @ |
moda @ |
moe @ pride |
moi @ |
mom @ |
monash @ |
money @ |
monster @ |
mormon @ |
mortgage @ |
moscow @ |
moto @ |
motorcycles @ |
mov @ |
movie @ |
mp @ ju |
mq @ |
mr @ gov |
ms @ com edu gov minisite net org |
msd @ |
mt @ com edu net org |
mtn @ |
mtr @ |
mu @ ac co com gov net or org |
museum @ |
music @ |
mv @ aero biz com coop edu gov info int mil museum name net org pro |
mw @ ac biz co com coop edu gov int net org |
mx @ com edu gob net org |
my @ biz com edu gov mil name net org |
mz @ ac adv co edu gov mil net org |
na @ alt co com gov net org |
nab @ |
nagoya @ |
name @ forgot.her forgot.his ispmanager keenetic |
navy @ dns v6 |
nba @ |
nc @ asso nom |
ne @ |
nec @ |
net *c.ts *hosting.ovh *icp *localto *p.azurewebsites *webpaas.ovh 1.azurestaticapps 2.azurestaticapps 3.azurestaticapps 4.azurestaticapps 5.azurestaticapps 6.azurestaticapps 7.azurestaticapps @ a.prod.fastly a.ssl.fastly adobeaemcloud adobeio-static adobeioruntime akadns akamai akamai-staging akamaiedge akamaiedge-staging akamaihd akamaihd-staging akamaiorigin akamaiorigin-staging akamaized akamaized-staging alwaysdata apps-1and1 appudo at-band-camp atl.jelastic.vps-host australiacentral-01.azurewebsites australiacentral2-01.azurewebsites australiaeast-01.azurewebsites australiasoutheast-01.azurewebsites austriaeast-01.azurewebsites azure-api azure-mobile azureedge azurefd azurestaticapps azurewebsites b.ssl.fastly barsy belgiumcentral-01.azurewebsites bg5 blackbaudcdn blob.core.usgovcloudapi blob.core.windows blogdns boomla botdash bounceme bplaced brazilsouth-01.azurewebsites brazilsoutheast-01.azurewebsites broke-it buyshouses canadacentral-01.azurewebsites canadaeast-01.azurewebsites casacam cdn-edges cdn.cloudflare cdn.cloudflareanycast cdn.cloudflarecn cdn.cloudflareglobal cdn.prod.atlassian-dev cdn77-ssl centralindia-01.azurewebsites centralus-01.azurewebsites centralus.azurestaticapps centraluseuap-01.azurewebsites channelsdvr chilecentral-01.azurewebsites clickrising cloudaccess cloudapp cloudflare cloudfront cloudfunctions cloudjiffy cloudycluster community-pro ctfcloud dattolocal ddns ddns-ip de5 debian definima denmarkeast-01.azurewebsites deno dns-cloud dns-dynamic dnsalias dnsdojo dnsup does-it dontexist dsmynas dynalias dynathome dynu dynuddns dynv6 eastasia-01.azurewebsites eastasia.azurestaticapps eastasiastage-01.azurewebsites eastus-01.azurewebsites eastus2-01.azurewebsites eastus2.azurestaticapps eastus2euap-01.azurewebsites eastus3-01.azurewebsites eating-organic edgekey edgekey-staging edgesuite edgesuite-staging endofinternet entrypages familyds fastlylb feste-ip file.core.usgovcloudapi file.core.windows firewall-gateway fr-1.paas.massivegrid fra1-de.cloudjiffy francecentral-01.azurewebsites francesouth-01.azurewebsites freetls.fastly from-az from-co from-la from-ny gb germanynorth-01.azurewebsites germanywestcentral-01.azurewebsites gets-it ggff global.prod.fastly global.ssl.fastly grafana-dev ham-radio-op heteml hicam homeftp homeip homelinux homeunix hu in in-dsl in-the-band in-vpn indiasouthcentral-01.azurewebsites indonesiacentral-01.azurewebsites iobb ipifony ipv64 is-a-chef is-a-geek isa-geek israelcentral-01.azurewebsites israelnorthwest-01.azurewebsites italynorth-01.azurewebsites j.scaleforce japaneast-01.azurewebsites japanwest-01.azurewebsites jelastic.saveincloud jioindiacentral-01.azurewebsites jioindiawest-01.azurewebsites jls-sto1.elastx jls-sto2.elastx jls-sto3.elastx jp keyword-on kicks-ass kinghost knx-server koreacentral-01.azurewebsites koreasouth-01.azurewebsites krellian live-on localcert lon-1.paas.massivegrid lon-2.paas.massivegrid luyani mafelo malaysiawest-01.azurewebsites map.fastly map.fastlylb meinforum memset mexicocentral-01.azurewebsites moonscale myamaze mydatto mydissent myeffect myfritz mymediapc mypsx myradweb mysecuritycamera myspreadshop mysynology ndjp newzealandnorth-01.azurewebsites nhlfan njs.jelastic.vps-host nl0 no-ip nordeste-idc.saveincloud northcentralus-01.azurewebsites northcentralusstage-01.azurewebsites northeastus5-01.azurewebsites northeurope-01.azurewebsites norwayeast-01.azurewebsites norwaywest-01.azurewebsites now-dns ny-1.paas.massivegrid ny-2.paas.massivegrid office-on-the oninferno opik ownip pages.torproject pgafan podzone polandcentral-01.azurewebsites previewship privatizehealthinsurance qatarcentral-01.azurewebsites r.cdn77 rackmaze redirectme reserve-online ric.jelastic.vps-host routingthecloud ru sandbox.deno schokokeks scrapper-site se seidat selfip sells-it senseering servebbs serveblog serveftp serveminecraft server-on servicebus.usgovcloudapi servicebus.windows sg-1.paas.massivegrid shopselect siteleaf sn.mynetname soc.srcf southafricanorth-01.azurewebsites southafricawest-01.azurewebsites southcentralus-01.azurewebsites southcentralus2-01.azurewebsites southeastasia-01.azurewebsites southeastus5-01.azurewebsites southindia-01.azurewebsites spaincentral-01.azurewebsites spryt square7 squares static-access storage.yandexcloud subsc-pay supabase swedencentral-01.azurewebsites swedensouth-01.azurewebsites switzerlandnorth-01.azurewebsites switzerlandwest-01.azurewebsites sytes taiwannorth-01.azurewebsites taiwannorthwest-01.azurewebsites thruhere torproject trafficmanager ts tunnelmole twmail u.channelsdvr uaecentral-01.azurewebsites uaenorth-01.azurewebsites uk uksouth-01.azurewebsites ukwest-01.azurewebsites uni5 user.srcf usgovcloudapp usgovtrafficmanager vpndns vps-host vps.hrsn vusercontent web.core.usgovcloudapi web.core.windows webhop website.yandexcloud west1-us.cloudjiffy westcentralus-01.azurewebsites westeurope-01.azurewebsites westeurope.azurestaticapps westindia-01.azurewebsites westus-01.azurewebsites westus2-01.azurewebsites westus2.azurestaticapps westus3-01.azurewebsites yandexcloud za zabc |
netbank @ |
netflix @ |
network *alces @ aem appwrite arvo azimuth co tlon |
neustar @ |
new *builtwithrocket @ |
news @ noticeable |
next @ |
nextdirect @ |
nexus @ |
nf @ arts com firm info net other per rec store web |
nfl @ |
ng @ biz co.biz col com dl.biz edu firm gen go.biz gov i lg.biz ltd mil mobi name net ngo on.biz org plc sch |
ngo @ |
nhk @ |
ni @ ac biz co com edu gob in info int mil net nom org web |
nico @ |
nike @ |
nikon @ |
ninja @ dyn |
nissan @ |
nissay @ |
nl *transurl 123website @ cistron co demon gov hosting-cluster khplay myspreadshop site.hosting-cluster |
no 123hjemmeside @ aa aarborte aejrie afjord agdenes ah aknoluokta akrehamn al alaheadju alesund algard alstahaug alta alvdal amli amot andasuolo andebu andoy ardal aremark arendal arna aseral asker askim askoy askvoll asnes audnedal aukra aure aurland aurskog-holand austevoll austrheim averoy badaddja bahcavuotna bahccavuotna baidar bajddar balat balestrand ballangen balsfjord bamble bardu barum batsfjord bearalvahki beardu beiarn berg bergen berlevag bievat bindal birkenes bjerkreim bjugn bo.nordland bo.telemark bodo bokn bomlo bremanger bronnoy bronnoysund brumunddal bryne bu budejju bygland bykle cahcesuolo co davvenjarga davvesiida deatnu dep dielddanuorri divtasvuodna divttasvuotna donna dovre drammen drangedal drobak dyroy egersund eid eidfjord eidsberg eidskog eidsvoll eigersund elverum enebakk engerdal etne etnedal evenassi evenes evje-og-hornnes farsund fauske fedje fet fetsund fhs finnoy fitjar fjaler fjell fla flakstad flatanger flekkefjord flesberg flora floro fm folkebibl folldal forde forsand fosnes frana fredrikstad frogn froland frosta froya fuoisku fuossko fusa fylkesbibl fyresdal gaivuotna galsa gamvik gangaviika gaular gausdal giehtavuoatna gielda gildeskal giske gjemnes gjerdrum gjerstad gjesdal gjovik gloppen gol gran grane granvin gratangen grimstad grong grue gs.aa gs.ah gs.bu gs.fm gs.hl gs.hm gs.jan-mayen gs.mr gs.nl gs.nt gs.of gs.ol gs.oslo gs.rl gs.sf gs.st gs.svalbard gs.tm gs.tr gs.va gs.vf gulen guovdageaidnu ha habmer hadsel hagebostad halden halsa hamar hamaroy hammarfeasta hammerfest hapmir haram hareid harstad hasvik hattfjelldal haugesund hemne hemnes hemsedal herad heroy.more-og-romsdal heroy.nordland hitra hjartdal hjelmeland hl hm hobol hof hokksund hol hole holmestrand holtalen honefoss hornindal horten hoyanger hoylandet hurdal hurum hvaler hyllestad ibestad idrett inderoy iveland ivgu jan-mayen jessheim jevnaker jolster jondal jorpeland kafjord karasjohka karasjok karlsoy karmoy kautokeino kirkenes klabu klepp kommune kongsberg kongsvinger kopervik kraanghke kragero kristiansand kristiansund krodsherad krokstadelva kvafjord kvalsund kvam kvanangen kvinesdal kvinnherad kviteseid kvitsoy laakesvuemie lahppi langevag lardal larvik lavagis lavangen leangaviika lebesby leikanger leirfjord leirvik leka leksvik lenvik lerdal lesja levanger lier lierne lillehammer lillesand lindas lindesnes loabat lodingen lom loppa lorenskog loten lund lunner luroy luster lyngdal lyngen malatvuopmi malselv malvik mandal marker marnardal masfjorden masoy matta-varjjat meland meldal melhus meloy meraker midsund midtre-gauldal mil mjondalen mo-i-rana moareke modalen modum molde mosjoen moskenes moss mr muosat museum myspreadshop naamesjevuemie namdalseid namsos namsskogan nannestad naroy narviika narvik naustdal navuotna nedre-eiker nes.akershus nes.buskerud nesna nesodden nesoddtangen nesseby nesset nissedal nittedal nl nord-aurdal nord-fron nord-odal norddal nordkapp nordre-land nordreisa nore-og-uvdal notodden notteroy nt odda of oksnes ol omasvuotna oppdal oppegard orkanger orkdal orland orskog orsta os.hedmark os.hordaland osen oslo osoyro osteroy ostre-toten overhalla ovre-eiker oyer oygarden oystre-slidre porsanger porsangu porsgrunn priv rade radoy rahkkeravju raholt raisa rakkestad ralingen rana randaberg rauma re rendalen rennebu rennesoy rindal ringebu ringerike ringsaker risor rissa rl roan rodoy rollag romsa romskog roros rost royken royrvik ruovat rygge salangen salat saltdal samnanger sande.more-og-romsdal sande.vestfold sande.xn--mre-og-romsdal-qqb sandefjord sandnes sandnessjoen sandoy sarpsborg sauda sauherad sel selbu selje seljord sf siellak sigdal siljan sirdal skanit skanland skaun skedsmo skedsmokorset ski skien skierva skiptvet skjak skjervoy skodje slattum smola snaase snasa snillfjord snoasa sogndal sogne sokndal sola solund somna sondre-land songdalen sor-aurdal sor-fron sor-odal sor-varanger sorfold sorreisa sortland sorum spjelkavik spydeberg st stange stat stathelle stavanger stavern steigen steinkjer stjordal stjordalshalsen stokke stor-elvdal stord stordal storfjord strand stranda stryn sula suldal sund sunndal suohkan surnadal svalbard sveio svelvik sykkylven tana tananger time tingvoll tinn tjeldsund tjielte tjome tm tokke tolga tonsberg torsken tr trana tranby tranoy troandin trogstad tromsa tromso trondheim trysil tvedestrand tydal tynset tysfjord tysnes tysvar uenorge ullensaker ullensvang ulstein ulvik unjarga utsira va vaapste vadso vaga vagan vagsoy vaksdal valer.hedmark valer.ostfold valle vang vanylven vardo varggat varoy vefsn vega vegarshei vennesla verdal verran vestby vestnes vestre-slidre vestre-toten vestvagoy vevelstad vf vgs vik vikna vindafjord voagat volda voss vossevangen xn--andy-ira xn--asky-ira xn--aurskog-hland-jnb xn--avery-yua xn--b-5ga.nordland xn--b-5ga.telemark xn--bdddj-mrabd xn--bearalvhki-y4a xn--berlevg-jxa xn--bhcavuotna-s4a xn--bhccavuotna-k7a xn--bidr-5nac xn--bievt-0qa xn--bjddar-pta xn--blt-elab xn--bmlo-gra xn--bod-2na xn--brnny-wuac xn--brnnysund-m8ac xn--brum-voa xn--btsfjord-9za xn--davvenjrga-y4a xn--dnna-gra xn--drbak-wua xn--dyry-ira xn--eveni-0qa01ga xn--finny-yua xn--fjord-lra xn--fl-zia xn--flor-jra xn--frde-gra xn--frna-woa xn--frya-hra xn--ggaviika-8ya47h xn--gildeskl-g0a xn--givuotna-8ya xn--gjvik-wua xn--gls-elac xn--h-2fa xn--hamary-fya xn--hbmer-xqa xn--hcesuolo-7ya35b xn--hery-ira.nordland xn--hery-ira.xn--mre-og-romsdal-qqb xn--hgebostad-g3a xn--hmmrfeasta-s4ac xn--hnefoss-q1a xn--hobl-ira xn--holtlen-hxa xn--hpmir-xqa xn--hyanger-q1a xn--hylandet-54a xn--indery-fya xn--jlster-bya xn--jrpeland-54a xn--karlsy-fya xn--karmy-yua xn--kfjord-iua xn--klbu-woa xn--koluokta-7ya57h xn--krager-gya xn--kranghke-b0a xn--krdsherad-m8a xn--krehamn-dxa xn--krjohka-hwab49j xn--ksnes-uua xn--kvfjord-nxa xn--kvitsy-fya xn--kvnangen-k0a xn--l-1fa xn--laheadju-7ya xn--langevg-jxa xn--ldingen-q1a xn--leagaviika-52b xn--lesund-hua xn--lgrd-poac xn--lhppi-xqa xn--linds-pra xn--loabt-0qa xn--lrdal-sra xn--lrenskog-54a xn--lt-liac xn--lten-gra xn--lury-ira xn--mely-ira xn--merker-kua xn--mjndalen-64a xn--mlatvuopmi-s4a xn--mli-tla xn--mlselv-iua xn--moreke-jua xn--mosjen-eya xn--mot-tla xn--msy-ula0h xn--mtta-vrjjat-k7af xn--muost-0qa xn--nmesjevuemie-tcba xn--nry-yla5g xn--nttery-byae xn--nvuotna-hwa xn--oppegrd-ixa xn--ostery-fya xn--osyro-wua xn--porsgu-sta26f xn--rady-ira xn--rdal-poa xn--rde-ula xn--rdy-0nab xn--rennesy-v1a xn--rhkkervju-01af xn--rholt-mra xn--risa-5na xn--risr-ira xn--rland-uua xn--rlingen-mxa xn--rmskog-bya xn--rros-gra xn--rskog-uua xn--rst-0na xn--rsta-fra xn--ryken-vua xn--ryrvik-bya xn--s-1fa xn--sandnessjen-ogb xn--sandy-yua xn--seral-lra xn--sgne-gra xn--skierv-uta xn--skjervy-v1a xn--skjk-soa xn--sknit-yqa xn--sknland-fxa xn--slat-5na xn--slt-elab xn--smla-hra xn--smna-gra xn--snase-nra xn--sndre-land-0cb xn--snes-poa xn--snsa-roa xn--sr-aurdal-l8a xn--sr-fron-q1a xn--sr-odal-q1a xn--sr-varanger-ggb xn--srfold-bya xn--srreisa-q1a xn--srum-gra xn--stjrdal-s1a xn--stjrdalshalsen-sqb xn--stre-toten-zcb xn--tjme-hra xn--tnsberg-q1a xn--trany-yua xn--trgstad-r1a xn--trna-woa xn--troms-zua xn--tysvr-vra xn--unjrga-rta xn--vads-jra xn--vard-jra xn--vegrshei-c0a xn--vestvgy-ixa6o xn--vg-yiab xn--vgan-qoa xn--vgsy-qoa0j xn--vler-qoa.hedmark xn--vler-qoa.xn--stfold-9xa xn--vre-eiker-k8a xn--vrggt-xqad xn--vry-yla5g xn--yer-zna xn--ygarden-p1a xn--ystre-slidre-ujb |
nokia @ |
norton @ |
now @ dyn here tmp |
nowruz @ |
nowtv @ |
np *@ |
nr @ biz com edu gov info net org |
nra @ |
nrw @ |
ntt @ |
nu @ enterprisecloud merseine mine shacknet |
nyc @ |
nz @ ac cloudns co cri geek gen govt health iwi kiwi maori mil net org parliament school xn--mori-qsa |
obi @ |
observer @ |
office @ |
okinawa @ |
olayan @ |
olayangroup @ |
ollo @ |
om @ co com edu gov med museum net org pro |
omega @ |
one *kin @ service website |
ong @ |
onion @ |
onl @ |
online @ barsy book eero eero-stage heimdns tnas websitebuilder |
ooo @ |
open @ |
oracle @ |
orange @ tech |
org @ accesscam ae al.eu altervista app.os.fedoraproject app.os.stg.fedoraproject asso.eu at.eu au.eu barsy be.eu beta.wmcloud bg.eu blogdns blogsite bmoattachments boldlygoingnowhere c.cdn77 ca.eu cable-modem camdvr cd.eu ch.eu cloud.fedoraproject cloudns cn.eu collegefan couchpotatofries cy.eu cz.eu ddnss de.eu dk.eu dnsalias dnsdojo doesntexist dontexist doomdns dpdns dsmynas duckdns dvrdns dynalias dyndns dynserv edu.eu ee.eu endofinternet endoftheinternet es.eu eu familyds fedorainfracloud fedorapeople fi.eu fr.eu freeddns freedesktop from-me fspages game-host go.dyndns gotdns gr.eu hatenadiary hepforge hk hobby-site home.dyndns homedns homeftp homelinux homeunix hopto hr.eu httpbin hu.eu ie.eu il.eu in-dsl in-vpn in.eu int.eu ip-dynamic iptime is-a-bruinsfan is-a-candidate is-a-celticsfan is-a-chef is-a-geek is-a-knight is-a-linux-user is-a-patsfan is-a-soxfan is-found is-local is-lost is-saved is-very-bad is-very-evil is-very-good is-very-nice is-very-sweet is.eu isa-geek it.eu jp.eu jpn js kicks-ass kr.eu lt.eu lu.eu lv.eu me.eu misconfused mk.eu mlbfan mt.eu my-firewall my.eu myfirewall myftp mysecuritycamera mywire net.eu nflfan ng.eu nl.eu no-ip no.eu now-dns nz.eu pimienta pl.eu podzone poivron potager pt.eu pubtls read-books readmyblog ro.eu routingthecloud roxa rsc.cdn77 ru.eu s3.teckids se.eu selfip sellsyourhome servebbs serveftp servegame si.eu sk.eu small-web spdns ssl.origin.cdn77-secure stuff-4-sale sweetpepper toolforge tr.eu tunk tuxfamily twmail ufcfan uk.eu us us.eu webhop webredirect wmcloud wmflabs wz za zapto |
organic @ |
origins @ |
osaka @ |
otsuka @ |
ott @ |
ovh @ nerdpol |
pa @ abo ac com edu gob ing med net nom org sld |
page @ aem blacktops bonto cans codeberg deed deuxfleurs draftbit flypod ginta gitmoap heyflow hlx hostilo hosting.agentlab linkyhost liveme louped meetsurge mybox mydoo mymagic nanou omgs pdns plesk prod prvcy rocky solidres statichost suddn tun.unrent unrent vibekit |
panasonic @ |
paris @ |
pars @ |
partners @ |
parts @ |
party @ |
pay @ |
pccw @ |
pe @ com edu gob mil net nom org |
pet @ |
pf @ com edu org |
pfizer @ |
pg *@ |
ph @ cloudns com edu gov i mil net ngo org |
pharmacy @ |
phd @ |
philips @ |
phone @ |
photo @ |
photography @ |
photos @ framer |
physio @ |
pics @ |
pictet @ |
pictures 1337 @ |
pid @ |
pin @ |
ping @ |
pink @ |
pioneer @ |
pizza @ ngrok |
pk 1sol @ ac biz com edu fam gkp gob gog gok gop gos gov net org web |
pl @ agro aid ap.gov art atm augustow auto babia-gora bedzin beep beskidy bialowieza bialystok bielawa bielsko bieszczady biz boleslawiec bydgoszcz bytom cfolks cieszyn co com czeladz czest dfirma dkonto dlugoleka ecommerce-shop edu elblag elk gda gdansk gdynia gliwice glogow gmina gniezno gorlice gov grajewo griw.gov gsm homesklep ic.gov ilawa info iqhs is.gov jaworzno jelenia-gora jgora kalisz karpacz kartuzy kaszuby katowice kazimierz-dolny kepno ketrzyn klodzko kmpsp.gov kobierzyce kolobrzeg konin konskowola konsulat.gov kppsp.gov krakow krasnik kutno kwp.gov kwpsp.gov lapy lebork leczna legnica lezajsk limanowa lodz lomza lowicz lubartow lubin lublin lukow mail malbork malopolska mazowsze mazury med media miasta mielec mielno mil mragowo mup.gov mw.gov myspreadshop naklo net nieruchomosci nom nowaruda nysa oia.gov oirm.gov oke.gov olawa olecko olkusz olsztyn oow.gov opoczno opole org oschr.gov ostroda ostroleka ostrowiec ostrowwlkp oum.gov pa.gov pabianice pc pila pinb.gov pisz piw.gov plock po.gov podhale podlasie polkowice pomorskie pomorze poniatowa powiat poznan pr.gov priv prochowice pruszkow przeworsk psp.gov psse.gov pulawy pup.gov radom rawa-maz realestate rel rybnik rzeszow rzgw.gov sa.gov sanok sdn.gov sdscloud sejny sex shop shoparena sieradz simplesite skierniewice sklep sko.gov skoczow slask slupsk so.gov sopot sos sosnowiec sr.gov stalowa-wola starachowice stargard starostwo.gov suwalki swidnica swidnik swiebodzin swinoujscie szczecin szczytno szkola targi tarnobrzeg tgory tm torun tourism travel turek turystyka tychy ug.gov ugim.gov um.gov umig.gov unicloud upow.gov uppo.gov us.gov ustka uw.gov uzs.gov walbrzych warmia warszawa waw wegrow wielun wif.gov wiih.gov winb.gov wios.gov witd.gov wiw.gov wkz.gov wlocl wloclawek wodzislaw wolomin wroc wroclaw wsa.gov wskr.gov wsse.gov wuoz.gov wzmiuw.gov you2 zachpomor zagan zakopane zarow zgierz zgora zgorzelec zp.gov zpisdn.gov |
place @ co ship |
play @ |
playstation @ |
plumbing @ |
plus *at.playit @ playit with.playit |
pm @ name own |
pn @ co edu gov net org |
pnc @ |
pohl @ |
poker @ |
politie @ |
porn @ |
post @ |
pr @ ac amp biz com edu est gov info isla name net org pro prof |
praxi @ |
press @ |
prime @ |
pro @ aaa aca acct avocat bar barsy cloudns cpa eng jur keenetic law med ngrok prod.enter recht |
prod @ |
productions @ |
prof @ |
progressive @ |
promo @ |
properties @ |
property @ |
protection @ |
pru @ |
prudential @ |
ps @ com edu gov net org plo sec |
pt 123paginaweb @ com edu gov int net nome org publ |
pub *id *kin @ barsy |
pw @ cloudns gov x443 |
pwc @ |
py @ com coop edu gov mil net org |
qa @ com edu gov mil name net org sch |
qpon @ |
quebec @ |
quest @ |
racing @ |
radio @ |
re @ asso can com netlib var |
read @ |
realestate @ |
realtor @ |
realty @ |
recipes @ |
red @ |
redumbrella @ |
rehab @ |
reise @ |
reisen @ |
reit @ |
reliance @ |
ren @ |
rent @ |
rentals @ |
repair @ |
report @ |
republican @ |
rest @ |
restaurant @ |
review @ |
reviews @ aem |
rexroth @ |
rich @ |
richardli @ |
ricoh @ |
ril @ |
rio @ |
rip @ clan |
ro @ arts barsy co com firm info nom nt org rec shop store tm www |
rocks @ lima-city myddns stackit v6 webspace |
rodeo @ |
rogers @ |
room @ |
rs @ ac barsy co edu gov in org ox shop.brendly |
rsvp @ |
ru *hosting.myjino *landing.myjino *spectrum.myjino *vps.myjino @ ac adygeya bashkiria bir cbg com dagestan edu eurodir gov grozny hb.cldmail int kalmykia kustanai marine mcdir mcpre mil mordovia msk myjino mytis na4u nalchik net nov org pp pyatigorsk ras spb vladikavkaz vladimir vps.mcdir |
rugby @ |
ruhr @ |
run *appwrite *build *code *database *migration *xver @ apps.mistral canva cloud cloud.mistral development ferrite frmr hosting.agentlab iran.liara liara lovable needle onporter ravendb repl rwx sanity sm stackit val vercel web.val wix |
rw @ ac co coop gov mil net org |
rwe @ |
ryukyu @ |
sa @ com edu gov med net org pub sch |
saarland @ |
safe @ |
safety @ |
sakura @ |
sale @ |
salon @ |
samsclub @ |
samsung @ |
sandvik @ |
sandvikcoromant @ |
sanofi @ |
sap @ |
sarl @ |
sas @ |
save @ |
saxo @ |
sb @ com edu gov net org |
sbi @ |
sbs @ |
sc @ com edu gov net org |
scb @ |
schaeffler @ |
schmidt @ |
scholarships @ |
school @ |
schule @ |
schwarz @ |
science @ |
scot @ co gov me mygov org service.gov |
sd @ com edu gov info med net org tv |
se 123minsida @ a ac b bd brand c com d e f fh fhsk fhv g h i iopsys itcouldbewor k komforb kommunalforbund komvux l lanbib m myspreadshop n naturbruksgymn o org p parti pp press r s t tm u w x y z |
search @ |
seat @ |
secure @ |
security @ |
seek @ |
select @ |
sener @ |
services @ loginline |
seven @ |
sew @ |
sex @ |
sexy @ |
sfr @ |
sg @ com edu enscaled gov net org |
sh *sbox @ bearly botda com ent.platform eu.platform gov hashbang lovable mil net now org surge teleport us.platform xport |
shangrila @ |
sharp @ |
shell @ |
shia @ |
shiksha @ |
shoes @ |
shop @ barsy barsyonline base hoplix shopware |
shopping @ |
shouji @ |
show @ ms |
si @ f5 gitpage is-a |
silk @ |
sina @ |
singles @ |
site *cloudera *platformsh *tst @ agental ams.scw ap-southeast-2.convex applippli artifen barsy byen ca-central-1.convex caffeine ceero chatgpt co convex cpanel cyon docsflowy elf eu-west-1.convex fastvps figma figma-gov fusebase greybull heyflow jele jouwweb kliv loginline madethis medusajs my.canva nippy notion novecore omniwe onstacks opensocial piebox playcode preview puter runable scw skyscribe sol sourcecraft square srht support us-east-1.convex waw.scw wirechunk wpsquared |
sj @ |
sk @ org |
ski @ |
skin @ |
sky @ |
skype @ |
sl @ com edu gov net org |
sling @ |
sm @ |
smart @ |
smile @ |
sn @ art com edu gouv org univ |
sncf @ |
so @ com edu gov me net org surveys zite |
soccer @ |
social @ |
softbank @ |
software @ |
sohu @ |
solar @ |
solutions @ |
song @ |
sony @ |
soy @ |
spa @ |
space @ app-ionos deepdynamic deployagent heiyu hf manus merka myfast project static.hf uber vibehost xs4all |
sport @ |
spot @ |
sr @ |
srl @ |
ss @ biz co com edu gov me net org sch |
st *cn @ co com consulado edu embaixada helioho kirara mil net noho org principe saotome store |
stada @ |
staples @ |
star @ |
statebank @ |
statefarm @ |
stc @ |
stcgroup @ |
stockholm @ |
storage @ |
store @ barsy sellfy shopware storebase |
stream @ |
studio @ ai sanity |
study @ |
style @ |
su @ abkhazia adygeya aktyubinsk arkhangelsk armenia ashgabad azerbaijan balashov bashkiria bryansk bukhara chimkent dagestan east-kazakhstan exnet georgia grozny ivanovo jambyl kalmykia kaluga karacol karaganda karelia khakassia krasnodar kurgan kustanai lenug mangyshlak mordovia msk murmansk nalchik navoi north-kazakhstan nov obninsk penza pokrovsk sochi spb tashkent termez togliatti troitsk tselinograd tula tuva vladikavkaz vladimir vologda |
sucks @ |
supplies @ |
supply @ |
support @ barsy |
surf @ |
surgery @ |
suzuki @ |
sv @ com edu gob org red |
swatch @ |
swiss @ |
sx @ gov |
sy @ com edu gov mil net org |
sydney @ |
systems @ miren |
sz @ ac co org |
tab @ |
taipei @ |
talk @ |
taobao @ |
target @ |
tatamotors @ |
tatar @ |
tattoo @ |
tax @ |
taxi @ |
tc @ |
tci @ |
td @ |
tdk @ |
team @ discourse jelastic |
tech @ app.layerbase cleverapps layerbase runable |
technology @ co |
tel @ |
temasek @ |
tennis @ |
teva @ |
tf @ sch |
tg @ |
th @ ac co go in mi net online or shop |
thd @ |
theater @ |
theatre @ |
tiaa @ |
tickets @ |
tienda @ |
tips @ |
tires @ |
tirol @ |
tj @ biz co com edu go gov int mil name net nic org test web |
tjmaxx @ |
tjx @ |
tk @ |
tkmaxx @ |
tl @ gov |
tm @ co com edu gov mil net nom org |
tmall @ |
tn @ com ens fin gov ind info intl mincom nat net orangecloud org perso tourism |
to 611 @ com direct.quickconnect edu gov mil net org vpnplus x0 |
today @ prequalifyme |
tokyo @ |
tools @ dyn.addr myaddr |
top *wadl @ |
toray @ |
toshiba @ |
total @ |
tours @ |
town @ |
toyota @ |
toys @ |
tr @ av bbs bel biz com dr edu gen gov gov.nc info k12 kep mil name nc net org pol tel tsk tv web |
trade @ |
trading @ |
training @ |
travel @ |
travelers @ |
travelersinsurance @ |
trust @ |
trv @ |
tt @ biz co com edu gov info mil name net org pro |
tube @ |
tui @ |
tunes @ |
tushu @ |
tv @ better-than dyndns from on-the-web sakura worse-than |
tvs @ |
tw @ club com ebiz edu game gov idv mil mydns mymailer.com net org url |
tz @ ac co go hotel info me mil mobi ne or sc tv |
ua @ biz cc cherkassy cherkasy chernigov chernihiv chernivtsi chernovtsy ck cn co com cr crimea cv cx dn dnepropetrovsk dnipropetrovsk donetsk dp edu gov if in inf ivano-frankivsk kh kharkiv kharkov kherson khmelnitskiy khmelnytskyi kiev kirovograd km kr kropyvnytskyi krym ks kv kyiv lg lt ltd lugansk luhansk lutsk lv lviv mk mykolaiv net nikolaev od odesa odessa org pl poltava pp rivne rovno rv sb sebastopol sevastopol sm sumy te ternopil uz uzhgorod uzhhorod v vinnica vinnytsia vn volyn yalta zakarpattia zaporizhzhe zaporizhzhia zhitomir zhytomyr zp zt |
ubank @ |
ubs @ |
ug @ ac co com edu go gov mil ne or org sc us |
uk *oraclegovcloudapps *sch @ ac affinitylottery.org api.gov barsy barsy.co barsyonline.co campaign.gov co conn copro cust.retrosnub.co glug.org gov hosp independent-commission independent-inquest independent-inquiry independent-panel independent-review j.layershift.co kk5 ltd lug.org lugs.org me myspreadshop.co net nh-serv.co nhs nimsite no-ip.co org plc police public-inquiry pymnt raffleentry.org royal-commission service.gov weeklylottery.org wwxx |
unicom @ |
university @ |
uno @ |
uol @ |
ups @ |
us @ aberdeen.wa ak al ann-arbor.mi ar as aws-gov.databricksapps az azure-api azurewebsites bainbridge-isl.wa bellevue.wa bremerton.wa c-om ca cc.ak cc.al cc.ar cc.as cc.az cc.ca cc.co cc.ct cc.dc cc.de cc.fl cc.ga cc.gu cc.hi cc.ia cc.id cc.il cc.in cc.ks cc.ky cc.la cc.ma cc.md cc.me cc.mi cc.mn cc.mo cc.ms cc.mt cc.nc cc.ne cc.nh cc.nj cc.nm cc.nv cc.ny cc.oh cc.ok cc.or cc.pa cc.pr cc.ri cc.sc cc.sd cc.tn cc.tx cc.ut cc.va cc.vi cc.vt cc.wa cc.wi cc.wv cc.wy centralia.wa chehalis.wa chtr.k12.ma cloudns co cog.mi ct dc de dni dst.mi eaton.mi fl forks.wa freeddns ga gen.mi gh.srv gig-harbor.wa gl.srv golffan gu heliohost hi hoquiam.wa ia id il in is-by isa k12.ak k12.al k12.ar k12.as k12.az k12.ca k12.co k12.ct k12.dc k12.fl k12.ga k12.gu k12.ia k12.id k12.il k12.in k12.ks k12.ky k12.la k12.ma k12.md k12.me k12.mi k12.mn k12.mo k12.ms k12.mt k12.nc k12.ne k12.nh k12.nj k12.nm k12.nv k12.ny k12.oh k12.ok k12.or k12.pa k12.pr k12.sc k12.tn k12.tx k12.ut k12.va k12.vi k12.vt k12.wa k12.wi k12.wy keyport.wa kingston.wa ks ky la land-4-sale lib.ak lib.al lib.ar lib.as lib.az lib.ca lib.co lib.ct lib.dc lib.fl lib.ga lib.gu lib.hi lib.ia lib.id lib.il lib.in lib.ks lib.ky lib.la lib.ma lib.md lib.me lib.mi lib.mn lib.mo lib.mt lib.nc lib.ne lib.nh lib.nj lib.nm lib.nv lib.ny lib.oh lib.ok lib.or lib.pa lib.pr lib.ri lib.sc lib.sd lib.tn lib.tx lib.ut lib.va lib.vi lib.vt lib.wa lib.wi lib.wy ma md me mi mn mo ms mt mus.mi nc nd ne ngo nh nj nm noip nsn nv ny oh ok olympia.wa or pa paroch.k12.ma phx.enscaled pointto port-angeles.wa port-ludlow.wa port-orchard.wa port-townsend.wa poulsbo.wa pr pvt.k12.ma redmond.wa renton.wa ri sc sd sea.wa seattle.wa sequim.wa servername shelton.wa silverdale.wa srv stuff-4-sale tec.mi tn tx ut va vi vt wa washtenaw.mi wi wv wy yarrow-point.wa |
uy @ com edu gub gv mil net org |
uz @ co com net org |
va @ |
vacations @ |
vana @ |
vanguard @ |
vc *0e @ com d.gv edu gov gv mil mydns net org |
ve @ arts bib co com e12 edu emprende firm gob gov ia info int mil net nom org rar rec store tec web |
vegas @ |
ventures @ |
verisign @ |
versicherung @ |
vet @ |
vg @ edu |
vi @ co com k12 net org |
viajes @ |
video @ |
vig @ |
viking @ |
villas @ |
vin @ |
vip @ hidns |
virgin @ |
visa @ |
vision @ |
viva @ |
vivo @ |
vlaanderen @ |
vn @ ac ad ai angiang ap bacgiang backan baclieu bacninh baria-vungtau bentre binhdinh binhduong binhphuoc binhthuan biz camau cantho caobang com daklak daknong danang dienbien dongnai dongthap edu gialai gov hagiang haiduong haiphong hanam hanoi hatinh haugiang health hoabinh hue hungyen id info int io khanhhoa kiengiang kontum laichau lamdong langson laocai longan namdinh name net nghean ninhbinh ninhthuan on org phutho phuyen pro quangbinh quangnam quangngai quangninh quangtri soctrang sonla tayninh thaibinh thainguyen thanhhoa thanhphohochiminh thuathienhue tiengiang travinh tuyenquang vinhlong vinhphuc yenbai |
vodka @ |
volvo @ |
vote @ |
voting @ |
voto @ |
voyage @ |
vu @ com edu net org |
wales @ |
walmart @ |
walter @ |
wang @ |
wanggou @ |
watch @ |
watches @ |
weather @ |
weatherchannel @ |
web @ |
webcam @ |
weber @ |
website @ framer |
wed @ |
wedding @ |
weibo @ |
weir @ |
wf @ biz sch |
whoswho @ |
wien @ |
wiki @ framer |
williamhill @ |
win @ |
windows @ |
wine @ |
winners @ |
wme @ |
woodside @ |
work @ puter |
works @ |
world @ atoms pub.atoms |
wow @ |
ws *advisor @ cloud66 com dyndns edu gov mypets net org poehali |
wtc @ |
wtf @ ddns |
xbox @ |
xerox @ |
xin @ |
xn--11b4c3d @ |
xn--1ck2e1b @ |
xn--1qqw23a @ |
xn--2scrj9c @ |
xn--30rr7y @ |
xn--3bst00m @ |
xn--3ds443g @ |
xn--3e0b707e @ |
xn--3hcrj9c @ |
xn--3pxu8k @ |
xn--42c2d9a @ |
xn--45br5cyl @ |
xn--45brj9c @ |
xn--45q11c @ |
xn--4dbrk0ce @ xn--4dbgdty6c xn--5dbhl8d xn--8dbq2a xn--hebda8b |
xn--4gbrim @ |
xn--54b7fta0cc @ |
xn--55qw42g @ |
xn--55qx5d @ |
xn--5su34j936bgsg @ |
xn--5tzm5g @ |
xn--6frz82g @ |
xn--6qq986b3xl @ |
xn--80adxhks @ |
xn--80ao21a @ |
xn--80aqecdr1a @ |
xn--80asehdb @ |
xn--80aswg @ |
xn--8y0a063a @ |
xn--90a3ac @ xn--80au xn--90azh xn--c1avg xn--d1at xn--o1ac xn--o1ach |
xn--90ae @ |
xn--90ais @ |
xn--9dbq2a @ |
xn--9et52u @ |
xn--9krt00a @ |
xn--b4w605ferd @ |
xn--bck1b9a5dre4c @ |
xn--c1avg @ |
xn--c2br7g @ |
xn--cck2b3b @ |
xn--cckwcxetd @ |
xn--cg4bki @ |
xn--clchc0ea0b2g2a9gcd @ |
xn--czr694b @ |
xn--czrs0t @ |
xn--czru2d @ |
xn--d1acj3b @ |
xn--d1alf @ |
xn--e1a4c @ |
xn--eckvdtc9d @ |
xn--efvy88h @ |
xn--fct429k @ |
xn--fhbei @ |
xn--fiq228c5hs @ |
xn--fiq64b @ |
xn--fiqs8s @ |
xn--fiqz9s @ |
xn--fjq720a @ |
xn--flw351e @ |
xn--fpcrj9c3d @ |
xn--fzc2c9e2c @ |
xn--fzys8d69uvgm @ |
xn--g2xx48c @ |
xn--gckr3f0f @ |
xn--gecrj9c @ |
xn--gk3at1e @ |
xn--h2breg3eve @ |
xn--h2brj9c @ |
xn--h2brj9c8c @ |
xn--hxt814e @ |
xn--i1b6b1a6a2e @ |
xn--imr513n @ |
xn--io0a7i @ |
xn--j1aef @ |
xn--j1amh @ |
xn--j6w193g @ xn--55qx5d xn--gmqw5a xn--mxtq1m xn--od0alg xn--uc0atv xn--wcvs22d |
xn--jlq480n2rg @ |
xn--jvr189m @ |
xn--kcrx77d1x4a @ |
xn--kprw13d @ |
xn--kpry57d @ |
xn--kput3i @ |
xn--l1acc @ |
xn--lgbbat1ad8j @ |
xn--mgb2ddes @ |
xn--mgb9awbf @ |
xn--mgba3a3ejt @ |
xn--mgba3a4f16a @ |
xn--mgba3a4fra @ |
xn--mgba7c0bbn0a @ |
xn--mgbaam7a8h @ |
xn--mgbab2bd @ |
xn--mgbah1a3hjkrd @ |
xn--mgbai9a5eva00b @ |
xn--mgbai9azgqp6j @ |
xn--mgbayh7gpa @ |
xn--mgbbh1a @ |
xn--mgbbh1a71e @ |
xn--mgbc0a9azcg @ |
xn--mgbca7dzdo @ |
xn--mgbcpq6gpa1a @ |
xn--mgberp4a5d4a87g @ |
xn--mgberp4a5d4ar @ |
xn--mgbgu82a @ |
xn--mgbi4ecexp @ |
xn--mgbpl2fh @ |
xn--mgbqly7c0a67fbc @ |
xn--mgbqly7cvafr @ |
xn--mgbt3dhd @ |
xn--mgbtf8fl @ |
xn--mgbtx2b @ |
xn--mgbx4cd0ab @ |
xn--mix082f @ |
xn--mix891f @ |
xn--mk1bu44c @ |
xn--mxtq1m @ |
xn--ngbc5azd @ |
xn--ngbe9e0a @ |
xn--ngbrx @ |
xn--nnx388a @ |
xn--node @ |
xn--nqv7f @ |
xn--nqv7fs00ema @ |
xn--nyqy26a @ |
xn--o3cw4h @ xn--12c1fe0br xn--12cfi8ixb8l xn--12co0c3b4eva xn--h3cuzk1di xn--m3ch0j3a xn--o3cyx2a |
xn--ogbpf8fl @ |
xn--otu796d @ |
xn--p1acf @ xn--41a xn--80aaa0cvac xn--90a1af xn--90amc xn--c1avg xn--h1ahn xn--h1aliz xn--j1adp xn--j1aef xn--j1ael8b |
xn--p1ai @ |
xn--pgbs0dh @ |
xn--pssy2u @ |
xn--q7ce6a @ |
xn--q9jyb4c @ |
xn--qcka1pmc @ |
xn--qxa6a @ |
xn--qxam @ |
xn--rhqv96g @ |
xn--rovu88b @ |
xn--rvc1e0am3e @ |
xn--s9brj9c @ |
xn--ses554g @ |
xn--t60b56a @ |
xn--tckwe @ |
xn--tiq49xqyj @ |
xn--unup4y @ |
xn--vermgensberater-ctb @ |
xn--vermgensberatung-pwb @ |
xn--vhquv @ |
xn--vuq861b @ |
xn--w4r85el8fhu5dnra @ |
xn--w4rs40l @ |
xn--wgbh1c @ |
xn--wgbl6a @ |
xn--xhq521b @ |
xn--xkc2al3hye2a @ |
xn--xkc2dl3a5ee0h @ |
xn--y9a3aq @ |
xn--yfro4i67o @ |
xn--ygbi2ammx @ |
xn--zfr164b @ |
xxx @ |
xyz *telebit @ botdash caffeine exe opentunnel |
yachts @ |
yahoo @ |
yamaxun @ |
yandex @ |
ye @ com edu gov mil net org |
yodobashi @ |
yoga @ |
yokohama @ |
you @ |
youtube @ |
yt @ int org |
yun @ |
za ac agric alt co edu gov grondar law mil net ngo nic nis nom org school tm web |
zappos @ |
zara @ |
zero @ |
zip @ |
zm @ ac biz co com edu gov info mil net org sch |
zone *triton *zerops @ eureka lima prg1-zerops stackit |
zuerich @ |
zw @ ac co gov mil org |
`;


// 输入是浏览器已经标准化的 hostname。未知、字面 IP、后缀本身都不向上扩展。
function siteFor(hostname) {
  const host = hostname.toLowerCase().replace(/\.$/, '');
  const exact = {scope:'host',from:host};
  const labels = host.split('.');
  if (labels.length < 2 || !labels.every(x => /^[a-z0-9-]+$/.test(x))) return exact;
  const tld = labels.pop();
  const offset = suffixData.indexOf('\n' + tld + ' ');
  if (offset < 0) return exact;
  const group = suffixData.slice(offset, suffixData.indexOf('|',offset));
  const has = token => group.includes(' ' + token + ' ');
  let depth = has('@') ? 0 : -1;
  for (let n = 0; n <= labels.length; n++) {
    const tail = n ? labels.slice(-n).join('.') : '@';
    if (has('!' + tail)) { depth = n - 1; break; }
    if (has(tail)) depth = Math.max(depth,n);
    if (n < labels.length && has('*' + tail)) depth = n + 1;
  }
  if (depth < 0 || depth >= labels.length) return exact;
  return {scope:'domain',from:labels.slice(-depth-1).join('.') + '.' + tld};
}


const defaults = () => ({
  version: 2, paused: false, button: 'all',
  home: false, related: false, rules: []
});

const scopes = {
  host: '仅此域名', domain: '域名及所有子域', page: '具体页面', prefix: '路径前缀'
};

function check(condition, message) {
  if (!condition) throw Error(message);
}

function shape(obj, fields) {
  check(obj && typeof obj === 'object' && !Array.isArray(obj) &&
    Object.keys(obj).length === fields.length && fields.every(k => Object.hasOwn(obj, k)),
    '配置字段缺失或多余，请对照导出格式。');
}

function address(value, hostOnly = false) {
  check(typeof value === 'string' && value.trim() && value.length <= 2048, '请填写地址，最多 2048 字符。');
  const input = value.trim();
  check(!/[\s\\\u0000-\u001f\u007f]/.test(input), '地址不能含空白、控制字符或反斜杠。');
  if (hostOnly) check(!/[\/?#@:%]/.test(input) || /^\[[a-f0-9:.]+\]$/i.test(input), '请只填域名，不含协议、端口或路径。');
  const full = hostOnly ? 'https://' + input : input;
  check(/^https?:\/\/[^/?#]+/i.test(full) && !/^https?:\/\/[^/?#]*@/i.test(full),
    '请输入完整的 http:// 或 https:// 地址，不含账号密码。');
  let url;
  try { url = new URL(full); } catch { throw Error('地址或端口不合法。'); }
  url.hostname = url.hostname.replace(/\.$/, '');
  check(url.hostname.length <= 253 && (url.hostname.startsWith('[') ||
    url.hostname.split('.').every(part => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(part))),
    '域名不合法，请勿使用通配符。');
  check(url.href.length <= 2048, '编码后的地址过长。');
  return url;
}

function normalizeRule(rule) {
  const timed = rule != null && Object.hasOwn(rule,'until');
  shape(rule, ['action','scope','from','to','enabled', ...(timed ? ['until'] : [])]);
  const {action, scope, from, to, enabled} = rule;
  check(['quick','block','redirect'].includes(action) && Object.hasOwn(scopes, scope) &&
    typeof scope === 'string' && typeof enabled === 'boolean', '规则类型或开关有误。');
  const isHost = scope === 'host' || scope === 'domain';
  const src = address(from, isHost);
  if (scope === 'prefix') check(!/[?#]/.test(src.href), '路径前缀不能含参数或锚点。');
  const result = {action, scope, from: isHost ? src.hostname : src.href, to: '', enabled};
  if (action === 'quick') {
    const site = siteFor(src.hostname);
    check(scope === 'host' || (scope === 'domain' && site.scope === scope && site.from === result.from),
      '快捷屏蔽范围不是可识别的独立站点。');
  }
  if (timed) {
    check(action !== 'redirect' && enabled && Number.isSafeInteger(rule.until) && rule.until > 0,
      '临时授权无效。');
    result.until = rule.until;
  }
  if (action === 'redirect') {
    const target = address(to);
    result.to = target.href;
    check(!matches(result, target), '目标也命中来源，会造成同址或循环跳转。');
  } else check(to === '', '屏蔽规则不应有目标。');
  return result;
}

const sources = new WeakMap();
function matches(rule, url) {
  const host = url.hostname.replace(/\.$/, '');
  if (rule.scope === 'host') return host === rule.from;
  if (rule.scope === 'domain') return host === rule.from || host.endsWith('.' + rule.from);
  if (!sources.has(rule)) sources.set(rule, new URL(rule.from));
  const src = sources.get(rule);
  if (src.hostname !== host || src.port !== url.port || src.protocol !== url.protocol) return false;
  const path = src.pathname;
  if (rule.scope === 'prefix') {
    return url.pathname === path || url.pathname.startsWith(path.endsWith('/') ? path : path + '/');
  }
  return url.pathname === path && (!src.search || src.search === url.search) &&
    (!src.hash || src.hash === url.hash);
}

function validate(config) {
  shape(config, Object.keys(defaults()));
  check(config.version === 2, '不支持此配置版本。');
  check(['paused','home','related'].every(k => typeof config[k] === 'boolean') &&
    ['bili','all','none'].includes(config.button), '开关或浮钮范围不合法。');
  check(Array.isArray(config.rules) && config.rules.length <= 300, '规则应为数组，最多 300 条。');
  const seen = new Set();
  const rules = config.rules.map((item, i) => {
    try {
      const rule = normalizeRule(item);
      const key = JSON.stringify([rule.action, rule.scope, rule.from]);
      check(!seen.has(key), '同类来源已存在，请编辑原规则。');
      seen.add(key);
      return rule;
    } catch (e) { throw Error('第 ' + (i + 1) + ' 条 · ' + e.message); }
  });
  // 每个固定目标最多有一条后继。即使当前有屏蔽覆盖，也不能留下潜在的活动环。
  const jumps = rules.filter(r => r.enabled && r.action === 'redirect');
  const done = new Set();
  for (const first of jumps) {
    let rule = first;
    const chain = new Set();
    while (rule && !done.has(rule)) {
      check(!chain.has(rule), '启用的重定向形成循环，请修改目标或停用冲突规则。');
      chain.add(rule);
      const dest = new URL(rule.to);
      rule = jumps.find(r => matches(r, dest));
    }
    for (const visited of chain) done.add(visited);
  }
  return {...config, rules};
}

function parseConfig(json, local = false, onUpgrade) {
  check(typeof json === 'string' && json.length <= 2000000, '配置文本过长。');
  let obj;
  try { obj = JSON.parse(json); } catch { throw Error('JSON 格式错误，请检查括号和引号。'); }
  // 一次性升级本地配置。旧手机开关不转换为任何屏蔽规则。
  const upgrading = local && obj?.version === 1 && typeof obj.mobileBlock === 'boolean';
  if (upgrading) {
    delete obj.mobileBlock;
    obj.version = 2;
    if (obj.button === 'bili') obj.button = 'all';
  }
  const config = validate(obj);
  check(local || !config.rules.some(r => r.until), '不能导入临时授权，请使用导出的备份。');
  if (upgrading) onUpgrade?.(config);
  return config;
}

function permanent(rule) {
  const {until, ...rest} = rule;
  return rest;
}

function quickBlock(config, site) {
  const list = [...config.rules];
  const index = list.findIndex(r => r.action === 'quick' && r.from === site.from && r.scope === site.scope);
  list[index < 0 ? list.length : index] = {...site, action:'quick', enabled:true, to:''};
  return {...config, paused:false, rules:list};
}

const durations = [5,15,30,60];
function reconnect(config, rule, minutes, now = Date.now()) {
  check(durations.includes(minutes) && rule.enabled && rule.action !== 'redirect' &&
    config.rules.includes(rule) && !(rule.until > now), '请选择时长或重新检查当前限制。');
  return {...config, rules:config.rules.map(r => r === rule ? {...r,until:now + minutes*60000} : r)};
}

function decide(config, url, now = Date.now()) {
  if (config.paused || !['http:', 'https:'].includes(url.protocol)) return {action: 'pass'};
  const site = url.hostname.replace(/\.$/, '');
  const bili = site === 'bilibili.com' || site.endsWith('.bilibili.com');
  let jump, deadline;
  for (const rule of config.rules) {
    if (!rule.enabled || !matches(rule, url)) continue;
    if (rule.action === 'redirect') jump ||= rule;
    else if (rule.until > now) deadline = Math.min(deadline ?? Infinity,rule.until);
    else return {action:'block',restriction:rule};
  }
  return {...(jump || {action: bili ? 'bili' : 'pass'}), deadline};
}

const homeFeeds = [
  '.recommended-container_floor-aside', '.recommend-container__2-line',
  '.bili-feed4 .recommended-container', '.bili-feed4 .feed2 .feed-card',
  '.bili-feed4-layout .feed-card', '.feed2 .feed-card', '.feed-roll-btn',
  '.m-home .video-list', '.m-head .m-recommend-view .list-view',
  '.m-head .video-list .card-box', '.m-home .recommend-list'
];
const relatedFeeds = [
  '#reco_list', '.recommend-list-v1', '.recommend-list-container',
  '.right-container .rec-list', '.right-container .video-page-card-small',
  '.m-video .related-list', '.m-video .recommend-list', '.m-video .video-list',
  '.m-video2 .video-list', '.m-video2 .relate-list',
  '#app .video-list .card-box', '.video-detail .related-video',
  '.related-video-list', '.video-recommend-list'
];

function biliCSS(config, url) {
  if (!['bilibili.com','www.bilibili.com','m.bilibili.com'].includes(url.hostname.replace(/\.$/, ''))) return '';
  const home = config.home && /^\/(?:index\.html)?$/.test(url.pathname);
  const video = config.related && /^\/video\/[^/]+/.test(url.pathname);
  if (!home && !video) return '';
  const targets = home ? homeFeeds : relatedFeeds;
  // 只隐藏内容区。留出首屏高度，以免底部的加载哨兵一直进入视口。
  const space = home ? `
    :is(.bili-feed4-layout, .bili-feed4 .feed2, .m-head .m-home, .m-head .m-recommend-view) {
      min-height: 105vh !important;
    }
    :is(.bili-feed4-layout, .m-head .m-home, .m-head .m-recommend-view)::after {
      content: "FocusWeb · 首页推荐已隐藏";
      display:block; text-align:center; padding:clamp(50px,16vh,180px) 0;
      font:14px/1.7 system-ui,sans-serif; color:#83928f;
    }` : '';
  return targets.join(',\n') + '{display:none !important}' + space;
}

const theme = `
:host { all:initial!important; color-scheme:light; }
* { box-sizing:border-box; }
dialog, .pin, .cover { font:15px/1.55 "Segoe UI","Microsoft YaHei",system-ui,sans-serif;
  color:#152f33; letter-spacing:normal; text-align:left; }
dialog { padding:0; width:min(452px,96vw); max-width:none; max-height:92dvh; border:0;
  background:#f7f9f9; border-radius:20px; box-shadow:0 16px 70px #10282642; }
dialog[open] { display:flex; flex-direction:column; }
dialog::backdrop { background:#0b24356b; }
header, nav, .line, .buttons, .brand { display:flex; align-items:center; gap:10px; }
header, nav { padding:12px 18px; background:white; flex-shrink:0; }
header, .line { justify-content:space-between; }
header { padding-bottom:4px; }
.brand { font-size:19px; font-weight:700; letter-spacing:-.5px; }
.mark { display:grid; place-items:center; width:32px; height:32px; border-radius:11px;
  background:#105b56; color:white; font:bold 20px system-ui; }
nav { padding:0 18px; border-bottom:1px solid #dfe7e6; gap:16px; }
nav button { border-radius:0; border-bottom:3px solid transparent; background:white; color:#516465; }
nav .current { border-color:#0a7669; color:#096154; }
main { overflow-y:auto; overscroll-behavior:contain; padding:16px; min-height:0; }
section { background:white; padding:16px; border:1px solid #e0e8e7; border-radius:14px; }
section+section, p+div, textarea+div, .field+.field, .field+.buttons { margin-top:12px; }
h2, p { margin:0; }
h2 { font-size:16px; margin-bottom:6px; }
p, small { display:block; font-size:13px; color:#526766; overflow-wrap:anywhere; }
b { overflow-wrap:anywhere; }
button, input, select, textarea { font:inherit; color:inherit; }
input:not([type=checkbox]), select, textarea { display:block; width:100%; background:white;
  font-size:16px; border:1px solid #bacbc9; padding:9px; border-radius:9px; margin-top:5px; }
textarea { min-height:170px; font:14px/1.5 monospace; resize:vertical; }
button { border:0; background:#ebf3f2; color:#175d55; padding:8px 13px;
  min-height:44px; font-size:14px; font-weight:600; border-radius:10px; cursor:pointer; }
button:hover { filter:brightness(.96); }
:focus-visible { outline:3px solid #e8a14e; outline-offset:-2px; }
.primary, .pin { background:#08695e; color:white; }
.danger { background:#fff0ed; color:#9c3a2b; }
.field { display:block; font-size:14px; }
.line { min-height:48px; cursor:pointer; }
.line+.line { border-top:1px solid #eaf0ef; }
input[type=checkbox] { flex:none; appearance:none; width:42px; height:25px; border-radius:20px;
  padding:3px; background:#acbcbd; margin:0; cursor:pointer; }
input[type=checkbox]:checked { background:#097568; }
input[type=checkbox]::before { content:''; display:block; height:19px; width:19px; background:white;
  border-radius:50%; box-shadow:0 1px 3px #0002; }
input[type=checkbox]:checked::before { transform:translateX(17px); }
.buttons { flex-wrap:wrap; gap:8px; }
.buttons button { flex:auto; }
output { display:block; padding:12px 18px; background:#daf3e8; color:#155e50;
  font-size:14px; overflow-wrap:anywhere; }
output:empty { display:none; }
output.error { background:#ffece6; color:#942f18; }
.pin { position:fixed; bottom:calc(16px + env(safe-area-inset-bottom)); right:10px;
  z-index:2147483646; border-radius:50%; padding:0; width:44px; text-align:center;
  box-shadow:0 2px 14px #0e42362b; border:2px solid white; font:bold 19px system-ui; }
.cover { position:fixed; inset:0; z-index:2147483647; background:#f3f7f5; padding:24px;
  display:grid; place-items:center; overflow:auto; }
.cover section { width:min(360px,100%); padding:28px; }
.cover h2 { margin:22px 0 6px; font-size:23px; }
.end { display:flex; flex-direction:column; align-items:center; gap:20px;
  background:#181a1b; color:white; font:16px/1.6 Arial,sans-serif; text-align:center;
  padding:clamp(12px,3vh,34px) 18px max(22px,env(safe-area-inset-bottom)); overscroll-behavior:contain; }
.end article { max-width:720px; width:100%; }
.end h1 { margin:0 0 22px; font-size:clamp(23px,4vw,32px); line-height:1.5; }
.end p { font:inherit; color:inherit; margin:16px 0; }
.end ul { display:inline-block; text-align:left; margin:0; padding-left:22px; }
.end li { padding:2px 0; }
.end small { font:14px/1.6 Arial,sans-serif; color:#bbc2c5; }
.end footer { margin-top:auto; width:min(390px,100%); }
.end button { color:#fff; background:transparent; border:1px solid #808486; border-radius:6px; }
.end .manage { border:0; color:#bbc2c5; text-decoration:underline; text-underline-offset:4px; }
.end button:hover, .end button[aria-pressed=true], .end .confirm { color:#181a1b; background:#fff; }
.end .request { min-width:172px; font-size:16px; letter-spacing:2px; }
.end button:disabled { color:#aaa; background:#333; cursor:default; }
.end .times { display:grid; grid-template-columns:repeat(4,1fr); gap:7px; }
.times button { padding:8px 2px; font-weight:400; }
.end .buttons { margin-top:12px; }
.end article, .end footer { flex:none; }
.quick { width:100%; background:#153f3f; color:white; margin-top:10px; }
@media(max-width:530px) {
  .end { font-size:14px; gap:12px; }
  .end p { margin:13px 0; }
}
@media(max-width:530px) {
  dialog { margin:auto auto 0; width:100%; border-radius:20px 20px 0 0; padding-bottom:env(safe-area-inset-bottom); }
  main { padding:12px; }
}
`;

function node(tag, ...parts) {
  const el = document.createElement(tag);
  el.append(...parts);
  return el;
}
function styled(tag, css, ...parts) {
  const el = node(tag, ...parts);
  el.className = css;
  return el;
}
function button(label, run, css = '') {
  const el = styled('button', css, label);
  el.type = 'button';
  el.onclick = run;
  return el;
}
function pick(values, current) {
  const select = node('select');
  for (const [value, label] of Object.entries(values)) select.add(new Option(label, value));
  select.value = current;
  return select;
}
function toggle(label, value, change) {
  const box = node('input');
  box.type = 'checkbox';
  box.checked = value;
  box.onchange = () => {
    if (!change(box.checked)) box.checked = value;
  };
  return styled('label', 'line', label, box);
}
const brand = () => styled('div', 'brand', styled('span','mark','F'), 'FocusWeb');
const row = (...items) => styled('div','buttons', ...items);
const field = (name, el) => styled('label','field', name, el);

function createPanel(root, read, write) {
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(theme);
  root.adoptedStyleSheets = [sheet];
  const main = node('main');
  const status = node('output');
  const nav = node('nav');
  const dialog = node('dialog', node('header', brand(), button('关闭', () => dialog.close())),
    nav, main, status);
  dialog.setAttribute('aria-label','FocusWeb 设置');
  root.append(dialog);
  const pin = button('F', () => open(), 'pin');
  pin.setAttribute('aria-label','打开 FocusWeb 设置');
  pin.title = 'FocusWeb 设置';
  let cover, tab = 0;
  function message(text, error = false) {
    status.className = error ? 'error' : '';
    status.textContent = text;
  }
  function save(next, notice = '已保存') {
    const scroll = main.scrollTop;
    try { write(validate(next)); }
    catch (error) { message(error.message, true); return false; }
    display(tab);
    main.scrollTop = scroll;
    message(notice);
    return true;
  }
  function display(index) {
    tab = index;
    message('');
    const cfg = read();
    nav.replaceChildren(...['专注','规则 · ' + cfg.rules.length,'备份'].map((name, i) =>
      button(name, () => display(i), i === tab ? 'current' : '')));
    main.replaceChildren();
    main.scrollTop = 0;
    if (tab === 1) return rules(cfg);
    if (tab === 2) return backup(cfg);
    const setting = (key, label) => toggle(label, cfg[key], v => save({...cfg, [key]:v}));
    const scope = pick({bili:'仅 B 站', all:'所有网站', none:'隐藏浮钮'}, cfg.button);
    scope.onchange = () => save({...cfg, button:scope.value});
    const site = siteFor(location.hostname);
    const active = cfg.rules.find(r => r.action === 'quick' && r.enabled && r.from === site.from && r.scope === site.scope);
    const quick = node('section',node('b',site.from),
      node('p', (site.scope === 'domain' ? '含所有子域' : '仅当前主机') +
        (cfg.paused ? ' · 屏蔽时将恢复全部功能' : ' · 持续生效，可申请限时重连')));
    if (active?.until > Date.now() && !cfg.paused) {
      quick.append(node('p','临时访问至 ' + new Date(active.until).toLocaleTimeString()));
    }
    quick.append(button('快捷屏蔽当前网站', () => {
      if (save(quickBlock(cfg,site))) dialog.close();
    },'quick'));
    main.append(
      quick,
      node('section', setting('paused','暂停全部功能'),
        node('p', cfg.paused ? '已暂停，恢复后按原配置运行。' : '更改立即保存，并同步到本机其他标签页。')),
      node('section', node('h2','哔哩哔哩'), node('p','专注预设会隐藏两类推荐，保留搜索和播放。'),
        row(button('开启专注预设', () => save({...cfg, home:true, related:true},
          cfg.paused ? '预设已保存，当前仍暂停。' : '已开启两类推荐隐藏。'), 'primary')),
        setting('home','隐藏首页推荐'), setting('related','隐藏播放页相关推荐')),
      node('section', field('浮动按钮',scope), node('p','隐藏后可从油猴菜单重新打开设置。')));
  }
  function rules(cfg) {
    main.append(node('section', node('p','屏蔽优先。同一地址命中多条重定向时，按列表顺序取第一条。'),
      row(button('添加规则', () => edit(cfg), 'primary'))));
    if (!cfg.rules.length) main.append(node('section',node('p','还没有规则。可以屏蔽一个站点，或把首页跳转到关注动态。')));
    cfg.rules.forEach((rule, i) => {
      const change = patch => save({...cfg, rules:cfg.rules.map((r,j) => i === j ? {...permanent(r),...patch} : r)});
      const item = node('section', toggle(({quick:'快捷屏蔽',block:'屏蔽',redirect:'重定向'})[rule.action] +
        ' · ' + scopes[rule.scope], rule.enabled, v => change({enabled:v})), node('b',rule.from));
      if (rule.until > Date.now()) item.append(node('p','临时访问至 ' + new Date(rule.until).toLocaleString()),
        button('立即恢复屏蔽', () => change({})));
      if (rule.to) item.append(node('p','→ ' + rule.to));
      const actions = row();
      if (rule.action !== 'quick') actions.append(button('编辑', () => edit(cfg, i)));
      actions.append(button('删除', () => {
        actions.replaceChildren(button('确认删除', () => save({...cfg, rules:cfg.rules.filter((_,j) => i !== j)}),
          'danger'), button('取消', () => display(1)));
      }, 'danger'));
      item.append(actions);
      main.append(item);
    });
  }
  function edit(cfg, index = -1) {
    message('');
    const old = cfg.rules[index] || {action:'block',scope:'host',from:'',to:'',enabled:true};
    const action = pick({block:'屏蔽',redirect:'重定向'},old.action);
    const scope = pick(scopes,old.scope);
    const from = node('input'), to = node('input');
    for (const input of [from,to]) {
      input.type = 'text'; input.autocomplete = 'off'; input.spellcheck = false;
      input.autocapitalize = 'none'; input.inputMode = 'url';
    }
    from.value = old.from;
    to.value = old.to;
    to.placeholder = 'https://t.bilibili.com/';
    const hint = node('small');
    const target = field('目标网址',to);
    const hostMode = () => ['host','domain'].includes(scope.value);
    function sync() {
      target.style.display = action.value === 'block' ? 'none' : 'block';
      hint.textContent = {
        host:'仅匹配填写的主机，含所有路径和端口。',
        domain:'例如 bilibili.com 同时匹配 www 和 m 子域。',
        page:'路径完全相同。未填的参数和锚点不参与匹配。',
        prefix:'按路径段匹配。/video 可匹配 /video/123，不能匹配 /videos。'
      }[scope.value];
      from.placeholder = hostMode() ? 'www.bilibili.com' : 'https://www.bilibili.com/';
    }
    action.onchange = sync;
    scope.onchange = sync;
    sync();
    main.replaceChildren(node('section',node('h2', index < 0 ? '添加规则' : '编辑规则'),
      field('操作',action),field('匹配范围',scope),field('来源',from),hint,
      row(button('填入本站或当前路径', () => {
        from.value = hostMode() ? location.hostname : location.origin + location.pathname;
      })), target,
      row(button('取消', () => display(1)),button('保存规则', () => {
        const list = [...cfg.rules];
        list[index < 0 ? list.length : index] = {action:action.value,scope:scope.value,
          from:from.value,to:action.value === 'redirect' ? to.value : '',enabled:old.enabled};
        save({...cfg,rules:list});
      },'primary'))));
    main.scrollTop = 0;
  }
  function backup(cfg) {
    const area = node('textarea');
    area.setAttribute('aria-label','配置 JSON');
    area.spellcheck = false;
    area.placeholder = '在此粘贴 JSON，或点导出后复制。';
    area.autocomplete = 'off';
    const preview = node('div');
    area.oninput = () => { preview.replaceChildren(); message(''); };
    main.append(node('section',node('h2','本地备份'),node('p','配置可能包含私人网址，请妥善保管。只导入可信来源的配置。'),
      area, row(button('导出 JSON', () => {
        area.value = JSON.stringify({...cfg,rules:cfg.rules.map(permanent)},null,2);
        area.oninput(); area.focus(); area.select();
        message('已选中配置，可复制到本地保存。');
      }),button('检查导入', () => {
        try {
          const next = parseConfig(area.value);
          const count = next.rules.filter(r => r.enabled && r.action === 'redirect').length;
          message('');
          preview.replaceChildren(node('p','将覆盖全部设置。共 ' + next.rules.length + ' 条规则，'
            + count + ' 条跳转启用。导入会结束当前临时授权。'),
            button('确认覆盖并应用', () => save(next,'导入成功。'),'danger'));
        } catch (e) { preview.replaceChildren(); message(e.message,true); }
      },'primary')),preview));
  }
  function open(index = 0) {
    display(index);
    if (!dialog.open) dialog.showModal();
  }
  dialog.onclose = () => { if (!dialog.open) main.replaceChildren(); };
  for (const type of ['keydown','keyup','keypress','input','paste','copy','cut']) {
    root.addEventListener(type, e => e.stopPropagation());
  }
  function limit(rule) {
    const pair = (zh,en) => node('p',zh,node('br'),node('span',en));
    const scope = rule.scope === 'domain' ? rule.from + ' 及其子域' :
      rule.scope === 'host' ? rule.from : location.hostname + ' · ' + scopes[rule.scope];
    const footer = node('footer');
    function request() {
      const apply = button('确认重连', () => {
        try { write(validate(reconnect(read(),rule,chosen))); }
        catch (e) { note.textContent = e.message; }
      },'confirm');
      apply.disabled = true;
      let chosen;
      const note = node('small','仅对本条规则生效，到期自动断开。');
      const choices = styled('div','times');
      for (const minutes of durations) {
        const choice = button(minutes + ' 分钟', () => {
          chosen = minutes;
          for (const child of choices.children) child.setAttribute('aria-pressed',String(child === choice));
          apply.disabled = false;
        });
        choice.setAttribute('aria-pressed','false');
        choices.append(choice);
      }
      footer.replaceChildren(node('b','请选择允许访问的时间'),note,choices,
        row(button('取消',() => restore(true)),apply));
      choices.firstChild.focus();
      footer.scrollIntoView({block:'nearest'});
    }
    function restore(focus) {
      const trigger = button('申请重连',request,'request');
      footer.replaceChildren(trigger);
      if (focus) trigger.focus();
    }
    restore(false);
    const article = node('article',
      node('h1','今天就到这里吧。',node('br'),'The End of the Internet'),
      pair('你已经翻到了本站的最后一页。','You’ve reached the last page of this site.'),
      pair('这里没有下一条，也不用再往下滑了。','There’s nothing more to scroll through.'),
      pair('把接下来的几分钟留给自己吧。','Take the next few minutes for yourself.'),
      node('ul',node('li','去窗边看看远处 · Look out the window'),
        node('li','喝一杯水 · Have a glass of water'),
        node('li','翻几页书 · Read a few pages')),
      pair('等你想好要做什么，再回来。','Come back when you know what you’re here for.'),
      node('small','当前网站 · ' + location.hostname),
      node('small',(rule.action === 'quick' ? '快捷屏蔽' : '屏蔽规则') + ' · ' + scope),
      button('管理设置',() => open(1),'manage'));
    return styled('div','cover end',article,footer);
  }
  function show(showPin, blocked, warning = '') {
    pin.remove();
    cover?.remove();
    if (blocked) {
      if (dialog.open && !cover?.classList.contains('end')) dialog.close();
      cover = limit(blocked);
      root.append(cover);
    } else if (warning) {
      cover = styled('div','cover', node('section',brand(),node('h2','已停止跳转'),
        node('p',warning),row(button('管理设置', () => open(1)))));
      root.append(cover);
    } else {
      cover = null;
      if (showPin) root.append(pin);
    }
  }
  return {open,show,sync:() => { if (dialog.open) display(tab); }};
}

if (window.top !== window || !/^https?:$/.test(location.protocol)) return;

const storageKey = 'focusweb.settings.v1';
let timer, deadline, listener;
let config, raw, corrupt;
let ui, host, cleaner, curtain, waiting, bodyWait, lastURL, stopped = false, epoch = 0;
const read = () => config;

function load(value) {
  raw = value;
  try {
    config = raw === '' ? defaults() : parseConfig(raw, true, migrated => {
      const upgraded = JSON.stringify(migrated);
      if (GM_getValue(storageKey,'') === raw) {
        GM_setValue(storageKey,upgraded);
        raw = upgraded;
      }
    });
    corrupt = false;
  } catch {
    config = defaults();
    corrupt = true;
  }
}
function write(next) {
  if (GM_getValue(storageKey, '') !== raw) {
    throw Error('其他标签页已更改配置，请刷新本页再编辑。');
  }
  if (corrupt && !confirm('本地配置损坏，将覆盖为当前设置。继续吗？')) throw Error('已取消。');
  const value = JSON.stringify(next);
  GM_setValue(storageKey, value);
  raw = value;
  config = next;
  corrupt = false;
  apply();
}

function panel() {
  if (!ui) {
    host = document.createElement('div');
    ui = createPanel(host.attachShadow({mode:'closed'}), read, write);
  }
  if (!host.isConnected) document.documentElement.append(host);
  return ui;
}

function sheet(previous, css) {
  if (!css) {
    if (previous) document.adoptedStyleSheets = document.adoptedStyleSheets.filter(s => s !== previous);
    return null;
  }
  const active = previous || new CSSStyleSheet();
  active.replaceSync(css);
  if (!document.adoptedStyleSheets.includes(active)) {
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, active];
  }
  return active;
}

function redirect(rule, ticket) {
  // 站点可能把目标又送回来源。标签页中只保留限速计数，不记录网址。
  const valid = () => ticket === epoch && location.href === lastURL;
  GM_getTab(tab => {
    if (!valid()) return;
    const now = Date.now();
    if (!tab.start || now - tab.start > 10000 || now < tab.start) {
      tab.start = now;
      tab.count = 0;
    }
    if (++tab.count > 4) {
      panel().show(false, null, '短时间内跳转过多。请检查重定向规则，或暂停后继续。');
      return;
    }
    GM_saveTab(tab, () => {
      if (valid()) location.replace(rule.to);
    });
  });
}

function apply() {
  const ticket = ++epoch;
  lastURL = location.href;
  const url = new URL(lastURL);
  const result = decide(config, url);
  clearTimeout(timer);
  deadline = result.deadline;
  if (deadline) {
    timer = setTimeout(() => refresh(true), Math.max(0,Math.min(2147483647,deadline-Date.now())));
  }
  const block = result.action === 'block';
  const pin = config.button === 'all' || (config.button === 'bili' &&
    /(^|\.)bilibili\.com\.?$/.test(url.hostname));
  if (!block && stopped) {
    location.reload();
    return;
  }
  cleaner = sheet(cleaner, result.action === 'bili' ? biliCSS(config, url) : '');
  curtain = sheet(curtain, block ? 'html{overflow:hidden!important;background:#181a1b!important} html>body{display:none!important}' : '');
  if (!block && !pin && !ui && result.action === 'pass') return;
  if (!document.documentElement) return onRoot(apply);
  bodyWait?.disconnect();
  bodyWait = null;
  if (block) {
    // 过早停止解析会让 Edge 不再绘制首帧。正文从注入起已隐藏，
    // 只在解析器建立 body 后尝试停止尚未完成的加载。
    if (document.readyState === 'loading' && !stopped) {
      const stop = () => {
        if (!document.body) return;
        bodyWait?.disconnect();
        bodyWait = null;
        if (ticket !== epoch || document.readyState !== 'loading') return;
        stopped = true;
        window.stop();
      };
      if (document.body) stop();
      else {
        bodyWait = new MutationObserver(stop);
        bodyWait.observe(document.documentElement,{childList:true});
        document.addEventListener('DOMContentLoaded', () => {
          if (ticket === epoch) { bodyWait?.disconnect(); bodyWait = null; }
        },{once:true});
      }
    }
    if (!document.querySelector('meta[name="viewport"]')) {
      const meta = document.createElement('meta');
      meta.name = 'viewport';
      meta.content = 'width=device-width, initial-scale=1';
      (document.head || document.documentElement).append(meta);
    }
    if (document.body) document.querySelectorAll('video,audio').forEach(el => el.pause());
    panel().show(false, result.restriction);
    return;
  }
  if (pin || ui) panel().show(pin);
  if (result.action === 'redirect') redirect(result, ticket);
}

// 仅在注入早于根节点时等待一次，不观察页面内容。
function onRoot(fn) {
  if (document.documentElement) return fn();
  waiting?.disconnect();
  waiting = new MutationObserver(() => {
    if (!document.documentElement) return;
    waiting.disconnect();
    waiting = null;
    fn();
  });
  waiting.observe(document,{childList:true});
}
function route() {
  if (lastURL !== location.href) apply();
}
function refresh(force = false) {
  const value = GM_getValue(storageKey, '');
  const changed = raw !== value;
  if (changed) load(value);
  if (changed || force || (deadline && Date.now() >= deadline)) apply();
  if (changed) ui?.sync();
}
function resume() {
  if (listener !== undefined && !document.hidden) refresh();
}
function start() {
  listener = GM_addValueChangeListener(storageKey, (key, before, after, remote) => {
    if (remote) refresh();
  });
  refresh(true);
}
GM_registerMenuCommand('FocusWeb · 设置', () => onRoot(() => panel().open()));
window.addEventListener('urlchange', route);
window.addEventListener('popstate', route);
window.addEventListener('hashchange', route);
window.navigation?.addEventListener('currententrychange', route);
window.addEventListener('focus',resume);
document.addEventListener('visibilitychange',resume);
document.addEventListener('resume',resume);
window.addEventListener('pagehide', () => {
  ++epoch;
  clearTimeout(timer);
  GM_removeValueChangeListener(listener);
  listener = undefined;
  waiting?.disconnect();
  waiting = null;
  bodyWait?.disconnect();
  bodyWait = null;
});
window.addEventListener('pageshow', e => {
  if (e.persisted && listener === undefined) start();
  else resume();
});
start();
})();
