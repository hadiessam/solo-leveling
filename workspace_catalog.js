/* Catalog definitions only. User progress lives in the player save. */
const AgencyCatalog = {
  milestones: [
    ['Position the agency','Strategy','Compare three Egypt-based competitors and interview two buyers.','Write a positioning statement naming the buyer, problem and measurable value.'],
    ['Choose a profitable niche','Research','Estimate the addressable niche and typical ad budget.','Document an ideal client profile, disqualifiers and a validated buying trigger.'],
    ['Package the services','Offer design','Define channels, deliverables and scope exclusions.','Publish a scoped offer with cadence, success criteria and revision terms.'],
    ['Model pricing and margin','Finance','Estimate delivery hours, tools and acquisition costs in EGP.','Document a price floor, margin and client count needed for dollar retainers and agency scale.'],
    ['Build a professional presence','Brand','Set the name, identity and contact channel.','Publish a working agency page with offer, contact form and privacy information.'],
    ['Build a genuine portfolio','Creative strategy','Collect permission for real work or label an original demonstration clearly.','Publish a case study with attribution, method and only substantiated results.'],
    ['Build a prospect list','Prospecting','Define signals for Egyptian prospects and optional GCC or remote expansion.','Qualify ten prospects with source, fit and next action.'],
    ['Run outreach and discovery','Sales','Send tailored outreach and record follow-ups.','Document an actual discovery call and a client-specific campaign audit.'],
    ['Close the first paying client','Negotiation','Send a scoped proposal and record the negotiation.','Record the accepted scope and reference a genuinely received first payment.'],
    ['Onboard the client','Operations','Agree a signed contract, responsibilities, billing and access.','Complete kickoff with consent, brief and an approved measurement plan.'],
    ['Deliver a campaign','Delivery','Launch an approved campaign and document quality checks.','Document actual delivery against agreed success criteria and client acceptance.'],
    ['Report and retain','Account management','Send a report using verified metrics and explain what changed.','Document feedback, next actions and a renewal conversation.'],
    ['Write repeatable procedures','Operations','Map campaign launch, tracking QA and reporting workflows.','Test an SOP with another person and record improvements.'],
    ['Launch repeatable acquisition','Growth','Open the agency to enquiries and run a second acquisition cycle.','Show two dated acquisition cycles, outcomes and the next scheduled cycle.'],
    ['Delegate and sustain revenue','Leadership','Delegate a recurring task with acceptance checks and a capacity limit.','Document three consecutive months of received recurring revenue covering delivery costs and a sustainable workload.']
  ],
  courses: [
    ['ads-search','Google Ads Search Certification','Google Skillshop','Advertising','Build search campaigns around intent, bids and measurable goals.','Intermediate','3 h 40 min','https://skillshop.docebosaas.com/learn/courses/8692/google-ads-search-certification','Free foundational certification after assessment'],
    ['inbound-sales','Inbound Sales','HubSpot Academy','Sales','Qualify leads and lead a discovery conversation.','Beginner','3 h 06 min','https://academy.hubspot.com/courses/inbound-sales','Free certification after assessment'],
    ['digital-marketing','Digital Marketing','HubSpot Academy','Marketing','Plan acquisition across search, content and email.','Beginner','3 h 24 min','https://academy.hubspot.com/courses/digital-marketing','Free certification after assessment'],
    ['ai-search','AI Search Operating System','Semrush Academy','Analytics & AI','Audit brand visibility and select search performance measures.','Intermediate','40 min','https://www.semrush.com/academy/courses/ai-search-os/','Free certification after assessment'],
    ['flows','Get started with Power Automate','Microsoft Learn','Automation','Build and troubleshoot a scheduled workflow.','Beginner','Plan 1 hour','https://learn.microsoft.com/en-us/training/modules/get-started-flows/','Profile achievement only'],
    ['ai-trail','Get Started with Artificial Intelligence','Salesforce Trailhead','AI','Explore data, language models and responsible applications.','Beginner','3 h 15 min','https://trailhead.salesforce.com/content/learn/trails/get-started-with-ai-data','Trailhead badges only'],
    ['business-online','Bring your business online','Meta Blueprint','Business & entrepreneurship','Follow the learning path to set up a business presence and start advertising.','Beginner','Self-paced path','https://business.facebook.com/business/learn/courses/bring-your-business-online?locale=en_GB','Free lessons; separate paid certification exam']
  ].map(([id,title,provider,category,description,difficulty,duration,url,certificate]) => ({id,title,provider,category,description,difficulty,duration,url,certificate,access:'Free'})),
  books: [
    ['principles-marketing','Principles of Marketing','Maria Gomez Albrecht, Mark Green and Linda Hoffman','Digital marketing','Connect customer research, channel choice and marketing measurement.','Free online','https://openstax.org/details/books/principles-marketing'],
    ['entrepreneurship','Entrepreneurship','Michael Laverty and Chris Littel','Entrepreneurship','Evaluate opportunities, build a business model and plan a launch.','Free online','https://openstax.org/books/entrepreneurship/pages/1-introduction'],
    ['ogilvy','Ogilvy on Advertising','David Ogilvy','Advertising','Study creative briefs, direct response and advertising craft.','Paid book','https://www.penguinrandomhouse.com/books/124131/ogilvy-on-advertising-by-david-ogilvy/9780804170055/'],
    ['win','The Win Without Pitching Manifesto','Blair Enns','Agency management','Explore how specialist agencies position and sell their expertise.','Paid book','https://www.winwithoutpitching.com/books'],
    ['selling','To Sell Is Human','Daniel H. Pink','Sales and communication','Practice perspective-taking and clearer sales conversations.','Paid book','https://www.danpink.com/books/to-sell-is-human/'],
    ['deep-work','Deep Work','Cal Newport','Productivity','Design uninterrupted time for demanding projects.','Paid book','https://calnewport.com/deep-work/'],
    ['manager','The Making of a Manager','Julie Zhuo','Leadership','Learn how to give feedback, delegate and build a team.','Paid book','https://www.juliezhuo.com/book/manager.html'],
    ['habits','Atomic Habits','James Clear','Personal development','Build routines through small changes to behavior and environment.','Paid book','https://jamesclear.com/atomic-habits'],
    ['english-use','English Vocabulary in Use: Upper-intermediate','Michael McCarthy and Felicity O’Dell','English learning','Practice vocabulary in context and revisit it through exercises.','Paid book','https://dictionary.cambridge.org/shop/vocabulary/upper-intermediate']
  ].map(([id,title,author,category,description,access='Paid book',url=''])=>({id,title,author,category,description,access,url})),
  words: [
    ['brief','noun','A short document explaining what work is needed.','موجز العمل','Please send the campaign brief before the call.','Advertising','B1'],
    ['audience','noun','The people a message is meant to reach.','الجمهور','Our audience prefers short videos.','Marketing','B1'],
    ['deadline','noun','The latest time to finish something.','الموعد النهائي','Can we agree on a deadline for the report?','Remote work','B1'],
    ['follow up','phrasal verb','To contact someone again about an earlier conversation.','يتابع','I will follow up after the presentation.','Sales','B1'],
    ['invoice','noun','A document requesting payment for a service.','فاتورة','We sent the invoice after delivery.','Finance','B1'],
    ['clarify','verb','To make a point easier to understand.','يوضّح','Could you clarify the project scope?','Client communication','B2'],
    ['profit margin','noun','The share of revenue left after costs.','هامش الربح','We reviewed the profit margin before quoting a price.','Finance','B2'],
    ['workflow','noun','A sequence of tasks used to complete work.','سير العمل','The workflow sends an alert after approval.','Automation','B2'],
    ['forecast','verb','To estimate a future result using available information.','يتنبأ','We forecast demand using last quarter’s sales.','Business','B2'],
    ['handover','noun','The transfer of work or responsibility to another person.','تسليم المهام','Include the latest files in the handover.','Remote work','B2'],
    ['feedback','noun','Comments that help someone improve their work.','ملاحظات بنّاءة','Thank you for your feedback on the proposal.','Communication','B1'],
    ['prompt','noun','An instruction given to an AI system.','تعليمات للنموذج','Give the model a clear prompt and check its answer.','AI','B2'],
    ['reach','noun','The number of different people who see a message.','مدى الوصول','We compared reach across the two campaigns.','Advertising','B1'],
    ['negotiate','verb','To discuss terms in order to reach an agreement.','يتفاوض','We can negotiate the scope before signing.','Sales','B2'],
    ['allocate','verb','To set aside resources for a particular purpose.','يخصّص','Allocate part of the budget to testing.','Business','B2'],
    ['available','adjective','Ready to use or able to meet.','متاح','I am available on Tuesday morning.','Communication','B1']
  ].map(([title,part,definition,arabic,example,category,difficulty])=>({id:title.replace(/ /g,'-'),title,part,definition,arabic,example,category,difficulty}))
};
