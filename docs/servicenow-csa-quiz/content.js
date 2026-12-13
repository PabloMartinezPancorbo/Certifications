/* ServiceNow CSA, January 2026 official mainline blueprint.
 * All notes and questions are original AI-assisted preparation material, not official exam questions.
 * Official blueprint: https://nowlearning.servicenow.com/kb?id=kb_article_view&sysparm_article=KB0011554
 * The CSA passing cut score is NOT published. A practice mastery goal is not an official passing mark.
 */
const CSA_GUIDE_URL="https://nowlearning.servicenow.com/kb?id=kb_article_view&sysparm_article=KB0011554";
const CSA_DOC_URL="https://www.servicenow.com/docs/";
const CSA_DOCS={
 navigation:"https://www.servicenow.com/docs/r/platform-user-interface/using-the-next-experience-global-header.html",
 install:"https://www.servicenow.com/docs/r/platform-administration/application-manager/installing-apps-app-manager.html",
 forms:"https://www.servicenow.com/docs/r/platform-user-interface/c_FormContextMenu.html",
 filters:"https://www.servicenow.com/docs/r/platform-user-interface/c_Filters.html",
 dictionary:"https://www.servicenow.com/docs/r/platform-administration/table-administration-and-data-management/c_DataDictionaryTables.html",
 acl:"https://www.servicenow.com/docs/r/platform-security/access-control/exploring-access-control-list.html",
 deny:"https://www.servicenow.com/docs/r/platform-security/access-control/acl-denial-behavior.html",
 import:"https://www.servicenow.com/docs/r/integrate-applications/system-import-sets/c_ImportSetsKeyConcepts.html",
 cmdb:"https://www.servicenow.com/docs/r/servicenow-platform/configuration-management-database-cmdb/cnfig-mgmt-and-cmdb.html",
 sec:"https://www.servicenow.com/docs/r/platform-security/security-center/homepage.html",
 knowledge:"https://www.servicenow.com/docs/r/servicenow-platform/knowledge-management/create-a-knowledgebase.html",
 workflow:"https://www.servicenow.com/docs/r/build-workflows/workflow-studio/exploring-flows.html",
 rule:"https://www.servicenow.com/docs/r/application-development/business-rules-and-script-includes.html",
 updates:"https://www.servicenow.com/docs/r/application-development/system-update-sets/exploring-system-update-sets.html",
 csa:CSA_GUIDE_URL
};
const CSA_BLUEPRINTS={csa:{
  code:"CSA",name:"ServiceNow Certified System Administrator",questions:60,scored:60,unscored:0,minutes:90,
  pass:null,scaleMin:0,scaleMax:100,passingScorePublished:false,masteryTarget:90,
  guide:CSA_GUIDE_URL,
  note:"January 2026 CSA mainline blueprint. The live exam has 60 questions in 90 minutes. Each question is worth one point; the passing cut score is undisclosed. Mastery percentages in this app are study targets, not official pass predictions.",
  domains:[
    {n:1,name:"Platform Overview and Navigation",w:7,tasks:[
      {id:"1.1",t:"ServiceNow Platform overview",sum:"Understand the Now Platform as a cloud enterprise workflow platform and distinguish the platform, applications, modules, tables and records.",know:["Applications organise features; navigation modules take users to configured destinations.","Tables contain records; each record has fields; a form opens one record, a list shows many.","Configuration, personalisation and customisation are distinct decisions."]},
      {id:"1.2",t:"Platform capabilities and services",sum:"Recognise self-service, workflows, integration, knowledge, reporting, security and task management as shared platform capabilities.",know:["Multiple applications share platform services rather than each owning an isolated database.","Availability of a feature can depend on roles, plugins, entitlement and configuration.","Knowledge, Service Catalog, Workflow Studio and analytics solve different problems."]},
      {id:"1.3",t:"The ServiceNow Instance",sum:"Understand instances, development/test/production separation, release configuration and why test changes before production.",know:["An instance is an environment, not a module or a record.","Use a non-production instance or Personal Developer Instance for experiments.","Changing production security or schema should follow tested change controls."]},
      {id:"1.4",t:"Next Experience Unified Navigation",sum:"Find All, Favorites, History, Workspaces, search and context selectors within Next Experience.",know:["All is for application/module navigation; Favorites are saved shortcuts; History recalls visited pages.","Application scope and update set context influence configuration work.","A missing module may be caused by role/visibility restrictions rather than missing data."]}
    ]},
    {n:2,name:"Instance Configuration",w:10,tasks:[
      {id:"2.1",t:"Installing applications and plugins",sum:"Use Application Manager; recognise Store apps, plugins, dependencies, entitlement and non-reversible activations.",know:["Installed, available and entitled are different states.","Some plugins cannot be uninstalled; test and review dependencies.","Installing a feature does not automatically grant all users access."]},
      {id:"2.2",t:"Personalizing/customizing the instance",sum:"Distinguish user preferences, personal list customisation, system properties, instance-wide configuration and branding.",know:["Personalising a list changes presentation, not database schema.","A system property changes configurable platform behaviour; a user preference typically affects the user experience.","Global changes should be tested against other users and UI experiences."]},
      {id:"2.3",t:"Common user interfaces in the Platform",sum:"Distinguish Core UI forms/lists, Next Experience, Configurable Workspaces, Employee Center, Service Portal and UI Builder.",know:["Workspaces have purpose-built experiences; not every Core UI configuration behaves identically there.","A portal or Employee Center is not a database table.","Form Builder is the modern direction; older materials may name Form Designer and Form Layout."]}
    ]},
    {n:3,name:"Configuring Applications for Collaboration",w:20,tasks:[
      {id:"3.1",t:"Lists, Filters, and Tags",sum:"Search, sort, group, filter and edit records, use breadcrumbs, save filters and understand tags.",know:["AND requires both conditions; OR accepts either. Parenthesisation changes query meaning.","A filter changes the visible result set; it does not grant or enforce security.","Tags categorise records; list personalisation alters displayed columns."]},
      {id:"3.2",t:"List and Form anatomy",sum:"Identify record rows, field columns, reference fields, form headers, sections, activity streams, related lists and actions.",know:["Form = one record; list = many records.","Reference field points at another record; related list shows related records.","Work notes and additional comments have different intended audiences."]},
      {id:"3.3",t:"Form Configuration",sum:"Place existing fields in views and sections; configure related lists and distinguish layout changes from schema changes.",know:["Adding an existing field to a form does not create a new dictionary field.","Multiple views can present the same table differently.","Hiding a field is not equivalent to an ACL."]},
      {id:"3.4",t:"Form templates and saving options",sum:"Use templates to populate data; distinguish Save, Submit, Update, Insert and Insert and Stay.",know:["A template sets field values, not a new table or view.","Update typically saves an existing record and navigates away; Save typically remains on form.","Buttons and behaviour are configurable and may differ by UI."]},
      {id:"3.5",t:"Advanced Form Configuration",sum:"Understand formatters, related lists, form annotations, view rules and layout tools.",know:["A formatter can display a non-field form element, such as an activity formatter.","An embedded or related list is a presentation of relationships, not a field definition.","Form-level visibility does not replace server-side record security."]},
      {id:"3.6",t:"Task Management",sum:"Navigate assigned work, understand common Task fields, assignment groups, assignees and task inheritance.",know:["Incident, Problem and Change Request extend Task; they are distinct applications with shared fields.","Assignment group refers to a group; Assigned to refers to a user.","My Groups Work covers group work that is not yet assigned to an individual."]},
      {id:"3.7",t:"Visual Task Boards (VTBs)",sum:"Distinguish Freeform, Flexible and Guided boards, their card sources and how lanes behave.",know:["Freeform supports personal and mixed tasks with manually managed lanes.","Flexible is filtered table data with configurable lanes.","Guided lanes are derived from a field; moving a card may update the record."]},
      {id:"3.8",t:"Visualizations, Dashboards, and Platform Analytics",sum:"Interpret visualizations, aggregates, filters, dashboards and reporting experience distinctions.",know:["A dashboard contains visualizations, not raw tables.","Platform Analytics visualizations differ from legacy Core UI reports and PA widgets.","An aggregate count differs from average, sum or time-series performance indicators."]},
      {id:"3.9",t:"Notifications",sum:"Create and troubleshoot notifications based on record conditions or events, recipients and templates.",know:["An event is a triggerable platform signal, not itself an email.","Record change conditions and event-driven notifications are different trigger patterns.","Recipients can be users, groups or values derived from record fields."]}
    ]},
    {n:4,name:"Self Service & Automation",w:20,tasks:[
      {id:"4.1",t:"Knowledge Management",sum:"Manage knowledge bases, articles, categories, lifecycles and reading/contributing user criteria.",know:["Knowledge base is a container; knowledge article is content.","Can Read and Can Contribute are different eligibilities; Cannot Read can deny article access.","Approval Publish and Instant Publish are alternative workflow configurations."]},
      {id:"4.2",t:"Service Catalog",sum:"Differentiate catalog items, categories, record producers, order guides, variables, requests, requested items and tasks.",know:["Catalog item requests a service; record producer creates a target-table record; order guide combines items.","REQ contains RITMs; RITM can result in zero or more SCTASKs.","Variables collect catalog input; variable sets are reusable; multi-row variable sets collect rows."]},
      {id:"4.3",t:"Workflow Studio",sum:"Understand flows, triggers, subflows, actions, spokes, approvals, data pills, conditions and tests.",know:["Flow trigger starts a flow; a reusable subflow can be called with inputs.","An action performs a reusable operation; data pills connect outputs to later inputs.","Record triggers and catalog-specific triggers are not always interchangeable."]},
      {id:"4.4",t:"Virtual Agent",sum:"Recognise conversational topics, topic discovery, guided interactions and process handoff.",know:["Virtual Agent topics provide conversations, rather than merely displaying a static article.","Topics can collect input, invoke services and route to human support.","Current releases may expose topic authoring through Assistant Designer."]}
    ]},
    {n:5,name:"Database Management and Platform Security",w:30,tasks:[
      {id:"5.1",t:"Data Schema",sum:"Understand system tables, dictionary metadata, sys_id, reference types, inheritance, dot-walking, relationships and views.",know:["sys_id is an internal identifier distinct from a human-readable record number.","Reference fields link records by identifier; display values are human-readable representations.","Dictionary overrides change inherited field properties on particular child tables.","Database views join underlying tables for read-only analysis."]},
      {id:"5.2",t:"Application/Access Control",sum:"Grant roles through users/groups, evaluate table and field ACLs, understand Allow-If, Deny-Unless, scope and elevated security administration.",know:["Authentication identifies the principal; authorisation decides access.","An ACL can use roles, conditions and scripts; table and field requirements both matter.","Deny-Unless evaluates before Allow-If, and a failed matching Deny-Unless denies access.","A reference qualifier or hidden field is not a security control.","security_admin typically requires explicit elevation to modify ACLs."]},
      {id:"5.3",t:"Importing Data",sum:"Stage files in Import Sets, map fields, coalesce existing records, run transforms and interpret logs.",know:["Data Source → Import Set staging → Transform Map → target table.","Coalesce normally updates matched records and inserts non-matches; poor keys cause duplicates or wrong updates.","An Update Set migrates metadata; an Import Set loads business data.","Review transform errors and reference handling before production use."]},
      {id:"5.4",t:"CMDB and CSDM",sum:"Model configuration items and relationships and understand standardised service-data concepts.",know:["cmdb_ci contains CI records; cmdb_rel_ci holds relationships.","An asset and a CI serve different management purposes.","CSDM standardises business applications, services, offerings and foundation data.","IRE identification decides which CI matches; reconciliation governs data-source updates."]},
      {id:"5.5",t:"Security Center",sum:"Understand instance security posture, security-hardening recommendations, scan findings and remediation.",know:["Security Center surfaces customer security actions, posture and hardening findings.","A high hardening-compliance score is not an unconditional guarantee of security.","Do impact assessment before changing security settings."]},
      {id:"5.6",t:"Shared Responsibility Model",sum:"Separate customer instance/data governance from ServiceNow-managed infrastructure and shared security obligations.",know:["ServiceNow operates managed SaaS infrastructure; customers configure appropriate data access.","Identity, access, data classification and retention responsibilities are not eliminated by SaaS.","Encryption, vulnerability management and compliance involve shared responsibilities."]}
    ]},
    {n:6,name:"Data Migration and Integration",w:13,tasks:[
      {id:"6.1",t:"UI Policies",sum:"Configure visible, mandatory and read-only field behaviours based on conditions, order and Reverse if false.",know:["UI Policies are declarative form behaviours; use scripting where appropriate.","On load and Reverse if false change when and how actions apply.","Data Policies enforce data rules more broadly than client form-only UI Policies."]},
      {id:"6.2",t:"Business Rules",sum:"Distinguish Before, After, Async and Display rules, current/previous, order and server-side processing.",know:["Before modifies current prior to saving; After can update related records.","Async work is not completed synchronously; Display can populate g_scratchpad.","Avoid current.update() recursion within a Business Rule."]},
      {id:"6.3",t:"System update sets",sum:"Capture and move supported metadata between instances using complete, retrieve, preview, conflict resolution and commit.",know:["Update Sets usually do not move business data such as Incident records or CMDB CIs.","Source: capture → complete; target: retrieve → preview → commit.","Review captured configuration and dependencies before committing in the target instance."]},
      {id:"6.4",t:"Scripting in ServiceNow",sum:"Recognise server- versus client-side JavaScript, GlideRecord, gs, g_form, Script Includes, GlideAjax and client script types.",know:["JavaScript is the scripting language, not Java.","onLoad/onChange/onSubmit/onCellEdit are Client Script types.","GlideRecord and gs are server-side APIs; g_form is client-side.","Client checks alone cannot secure direct API or import updates."]}
    ]}
  ]
}};
const CSA_EXAM_LINKS=[
 {t:"Official CSA Mainline Exam Blueprint (January 2026)",u:CSA_GUIDE_URL},
 {t:"ServiceNow Product Documentation",u:CSA_DOC_URL},
 {t:"ServiceNow University: official training",u:"https://learning.servicenow.com/"},
 {t:"ServiceNow Developer Portal and PDI",u:"https://developer.servicenow.com/"},
 {t:"Access control documentation",u:CSA_DOCS.acl},
 {t:"Import Sets documentation",u:CSA_DOCS.import},
 {t:"Workflow Studio documentation",u:CSA_DOCS.workflow},
 {t:"Security Center documentation",u:CSA_DOCS.sec}
];

/* The learning glossary explicitly distinguishes underlying concepts, not memorised exam dumps.
 * Entries: [name, category, definition, key distinction, official documentation category]
 */
const CSA_GLOSSARY=[
 ["Now Platform","Platform","Cloud enterprise workflow platform with shared records, automation, security and user experiences.","Platform is not the same as an installed application.","csa"],
 ["Instance","Platform","A running ServiceNow environment with its own data and configuration.","Development, test and production should be treated as distinct environments.","csa"],
 ["Application","Platform","A collection of functionality for a business purpose.","An application may contain menus, modules, tables, forms, scripts and other metadata.","navigation"],
 ["Application menu","Navigation","Navigation grouping for application modules.","A menu is not a database object representing a record.","navigation"],
 ["Module","Navigation","A navigation entry that opens a configured destination.","Can point to lists, dashboards or other experiences.","navigation"],
 ["All","Navigation","The Next Experience view used to find applications and modules.","Different from Favorites and History.","navigation"],
 ["Favorites","Navigation","Saved navigation shortcuts chosen by a user.","Personal shortcut list, not a security grant.","navigation"],
 ["History","Navigation","Recently visited destinations.","A history item does not grant permission to revisit inaccessible data.","navigation"],
 ["Next Experience","UI","ServiceNow's modern unified navigation experience.","Not identical to a dedicated configurable workspace.","navigation"],
 ["Workspace","UI","Role-focused workspace experience for operational work.","Workspace forms may not share every Core UI customisation.","navigation"],
 ["Core UI","UI","Classic forms and lists used for many platform administration operations.","A different interface from Service Portal or Employee Center.","forms"],
 ["Employee Center","UI","Employee-facing self-service experience for services and knowledge.","Availability depends on installed/configured applications and access.","csa"],
 ["Service Portal","UI","Portal-based self-service framework.","Different from a workspace aimed at fulfilers.","csa"],
 ["UI Builder","UI","Tool to create modern configurable user experiences.","Not the same as the dictionary or table designer.","csa"],
 ["Form Builder","UI","Modern tool for building and configuring forms.","Form design is presentation, not schema enforcement.","forms"],
 ["Form Designer","UI","Legacy-style form design tooling.","Know the concept even if newer releases prefer Form Builder.","forms"],
 ["System property","Configuration","Stored setting that changes platform/application behaviour.","Not the same as a user preference.","csa"],
 ["User preference","Configuration","Setting that controls a user's personal experience.","Individual preferences may override a global default.","csa"],
 ["Plugin","Configuration","Platform capability installed/activated to provide functionality.","Some cannot be uninstalled; dependencies and entitlements matter.","install"],
 ["Application Manager","Configuration","Place to discover and install supported applications and plugins.","Installing is separate from granting access.","install"],
 ["ServiceNow Store","Configuration","Marketplace for ServiceNow applications and integrations.","Store app availability may depend on entitlements.","install"],
 ["Table","Data","Database collection of records of a common structure.","One table contains many records.","dictionary"],
 ["Record","Data","A single row/object in a ServiceNow table.","A form displays one record; a list displays many.","dictionary"],
 ["Field","Data","Attribute/column in a table.","An added field changes schema, unlike merely arranging a form.","dictionary"],
 ["Dictionary","Data","Metadata defining a table's fields and field attributes.","Stored in sys_dictionary.","dictionary"],
 ["Dictionary override","Data","Overrides supported inherited field settings on a child table.","Does not change every sibling child table.","dictionary"],
 ["sys_id","Data","Unique internal record identifier typically represented as 32 hex characters.","Distinct from INC/RITM numbers and reference display values.","dictionary"],
 ["Display value","Data","Human-readable value displayed for a referenced record.","Not necessarily the stored sys_id.","dictionary"],
 ["Reference field","Data","Field holding the relationship to a record in another table.","Reference qualifiers limit choices, not security.","dictionary"],
 ["Reference qualifier","Data","Constraint on selectable records in a reference field.","Does not substitute for ACLs.","dictionary"],
 ["Choice field","Data","Field with an allowed set of display labels and underlying values.","Label and stored value can differ.","dictionary"],
 ["Journal field","Data","Field type supporting appended activity such as work notes.","Not a normal overwrite-only plain string.","dictionary"],
 ["Table extension","Data","Inheritance of parent-table fields by a child table.","Incident extends Task; it need not duplicate parent definitions.","dictionary"],
 ["Schema map","Data","Graphical display of table relationships and inheritance.","Useful for exploring schema, not for changing access.","dictionary"],
 ["Dot-walking","Data","Traversing reference relationships to related fields.","Available in many configuration and scripting contexts.","dictionary"],
 ["Related list","UI","List of records related to the currently open record.","Not the same as a reference field.","forms"],
 ["Database view","Data","Read-only joined view across tables, useful for reporting.","Does not copy all underlying records.","dictionary"],
 ["List","UI","Display of multiple table records with sortable, filterable columns.","Different from a form showing one record.","filters"],
 ["Form","UI","View of one record with fields, sections and actions.","Form presentation is not record security.","forms"],
 ["Filter","UI","Conditions restricting which records are returned to a view.","Does not grant or deny underlying permissions.","filters"],
 ["Breadcrumbs","UI","Visual representation of applied list filter conditions.","Can be used to refine or remove conditions.","filters"],
 ["Tag","UI","User-oriented label for categorising records.","Not the same as a field ACL or task priority.","filters"],
 ["Form template","UI","Predefined field values that can be applied to a record.","Different from a view and not necessarily a save operation.","forms"],
 ["Form view","UI","Alternative arrangement of fields and sections on a table form.","Different views can show the same underlying record.","forms"],
 ["Activity formatter","UI","Form component displaying activity history and journal entries.","Formatter is presentation, not a new database field.","forms"],
 ["Task","Task","Common base table for many task-based records.","incident, problem, change_request and sc_task derive common fields.","dictionary"],
 ["Incident","Task","Record to restore service after an unplanned interruption.","Different from root cause management in Problem.","dictionary"],
 ["Problem","Task","Record used to manage underlying causes of incidents.","Different from Incident's immediate service-restoration focus.","dictionary"],
 ["Change Request","Task","Record for reviewing and controlling changes.","Distinct from Incident and Problem.","dictionary"],
 ["Assignment group","Task","Group assigned responsibility for a task.","Separate from Assigned to user.","dictionary"],
 ["Assigned to","Task","Individual user responsible for a task.","May be blank when work sits at group level.","dictionary"],
 ["My Groups Work","Task","Work assigned to groups for the user but not yet assigned to an individual.","Different from a user's own directly assigned work.","csa"],
 ["Work notes","Task","Internal collaboration updates in a journal field.","Different intended audience from Additional comments.","dictionary"],
 ["Additional comments","Task","Journal comments intended for customers/requesters where configured.","Not the same as internal Work notes.","dictionary"],
 ["Visual Task Board","Collaboration","Kanban-style board containing task cards in lanes.","Freeform, Flexible and Guided boards have different data semantics.","csa"],
 ["Freeform VTB","Collaboration","Board with manual lanes and mixed or personal tasks.","Not constrained to one filtered table in the same way as Flexible.","csa"],
 ["Flexible VTB","Collaboration","Filtered records from a table with manually defined lanes.","Contrast with field-controlled Guided lanes.","csa"],
 ["Guided VTB","Collaboration","Board whose lanes derive from a field's values.","Dragging a card can modify the field.","csa"],
 ["Platform Analytics","Analytics","ServiceNow's modern visualization and dashboard experience.","Do not assume old Core UI report widgets are native dashboard visualizations.","csa"],
 ["Dashboard","Analytics","Collection of relevant widgets or data visualizations.","Underlying data permissions still apply.","csa"],
 ["Notification","Collaboration","Communication sent when configured conditions or platform events occur.","An event is a signal; notification is the message.","csa"],
 ["Event","Automation","Platform event that can trigger notifications or other processing.","Generating an event does not itself send an email.","csa"],
 ["Knowledge base","Knowledge","Container and access/organisation boundary for knowledge articles.","Not itself an individual article.","knowledge"],
 ["Knowledge article","Knowledge","Published or draft content that users may read and maintain.","Lifecycle and permissions depend on knowledge configuration.","knowledge"],
 ["User criteria","Security","Eligibility rules used for knowledge/catalog access.","Not identical to table/field ACLs.","knowledge"],
 ["Can Read","Knowledge","Positive reader eligibility criterion for knowledge.","A matching Cannot Read can restrict access.","knowledge"],
 ["Can Contribute","Knowledge","Contribution eligibility for knowledge content.","Not the same as reading eligibility.","knowledge"],
 ["Service Catalog","Catalog","Self-service storefront for requesting goods, services and workflows.","Separate from Knowledge Management.","csa"],
 ["Catalog category","Catalog","Grouping for catalog items.","Not the same as a requested item record.","csa"],
 ["Catalog item","Catalog","Requestable good or service.","Normally participates in request/fulfillment process.","csa"],
 ["Record producer","Catalog","Catalog interface for creating a target-table record.","Not an ordinary RITM-producing item.","csa"],
 ["Order guide","Catalog","Guided selection of multiple related catalog items.","Can cascade common variable values.","csa"],
 ["Variable","Catalog","Input question on a catalog item or record producer.","Not necessarily a database field.","csa"],
 ["Variable set","Catalog","Reusable collection of catalog variables.","Different from Multi-Row Variable Set.","csa"],
 ["Multi-Row Variable Set","Catalog","Repeating group of variables used to collect rows.","A single variable set does not inherently collect repeated records.","csa"],
 ["Request","Catalog","Parent Service Catalog request (sc_request / REQ).","Can include multiple requested items.","csa"],
 ["Requested Item","Catalog","Individual catalog requested item (sc_req_item / RITM).","Can have one or more fulfillment tasks.","csa"],
 ["Catalog Task","Catalog","Fulfillment work task (sc_task / SCTASK).","Not a user-ordered catalog item itself.","csa"],
 ["Workflow Studio","Automation","Environment to build and manage workflow automations.","Includes flows, subflows and reusable actions.","workflow"],
 ["Flow","Automation","Automated process normally started by a trigger.","Can coordinate multiple actions and subflows.","workflow"],
 ["Trigger","Automation","Condition or event that begins execution of a flow.","Not the same as a reusable action.","workflow"],
 ["Subflow","Automation","Reusable workflow logic callable by another flow or process.","Does not require its own record/scheduled trigger.","workflow"],
 ["Action","Automation","Reusable operation in Workflow Studio.","Smaller unit than a complete flow.","workflow"],
 ["Spoke","Automation","Packaged IntegrationHub actions and related workflow capabilities.","Some spokes depend on entitlements and configuration.","workflow"],
 ["Data pill","Automation","Value available from a trigger or earlier action for mapping into later inputs.","Not a security role or table.","workflow"],
 ["Virtual Agent","Automation","Conversational self-service capability with topics and workflows.","Topic is a guided conversation, not only FAQ text.","csa"],
 ["Topic","Automation","Defined conversation unit in Virtual Agent.","May call a flow or direct users to human support.","csa"],
 ["User","Security","User account in sys_user representing a platform identity.","Authentication and authorisation are distinct.","acl"],
 ["Group","Security","Collection of users, often used to grant roles and assign work.","Group membership does not by itself secure every record.","acl"],
 ["Role","Security","Permission designation that can be assigned directly or through groups.","Effective access also depends on ACLs and conditions.","acl"],
 ["Inherited role","Security","Role received through group membership or role containment.","Removing it often requires modifying its source assignment.","acl"],
 ["admin","Security","Broad platform administration role.","security_admin privileges may require separate elevation.","acl"],
 ["security_admin","Security","Elevated privilege for sensitive security configuration such as ACL edits.","Elevation is usually session-specific.","acl"],
 ["ACL","Security","Access Control rule governing operations on tables, fields or other resources.","Table and field access both matter.","acl"],
 ["Allow-If","Security","ACL rule that permits access when its conditions pass.","Failing one matching allow rule is not always decisive if another applicable allow rule passes.","acl"],
 ["Deny-Unless","Security","ACL rule that denies access unless the required conditions pass.","Evaluated before Allow-If.","deny"],
 ["Application scope","Security","Namespace/boundary for scoped application resources.","Separate from end-user record authorisation.","acl"],
 ["Access Control Debugger","Security","Tools for inspecting why access rules allow or deny records/fields.","Test as an appropriately restricted user.","acl"],
 ["Data Source","Import","Definition of incoming data such as CSV/Excel/file/integration.","Input goes into staging before transform.","import"],
 ["Import Set","Import","Staging mechanism for imported data prior to target transformation.","Not the same as an Update Set.","import"],
 ["Transform Map","Import","Rules mapping import staging fields to target fields.","Coalesce defines matching existing target records.","import"],
 ["Coalesce","Import","Matching configuration used to update existing records or insert new ones.","Non-unique matches can update unintended records.","import"],
 ["CMDB","CMDB","Configuration Management Database for CIs and their relationships.","Different from the financial Asset inventory.","cmdb"],
 ["Configuration Item","CMDB","CI representing an object that must be managed for service configuration.","Often represented in cmdb_ci or child class.","cmdb"],
 ["CI relationship","CMDB","Relationship between CIs, stored in cmdb_rel_ci.","Supports dependencies and impact analyses.","cmdb"],
 ["CSDM","CMDB","Common Service Data Model that standardises service, application and foundation data.","A modelling framework, not one table.","cmdb"],
 ["Business application","CMDB","Application recognised in business/application portfolio context.","Different from a deployed application service.","cmdb"],
 ["Application service","CMDB","Operational deployed service and supporting infrastructure.","Not simply the label of a business application.","cmdb"],
 ["Service offering","CMDB","Specific consumable service commitment or variant.","Different from generic top-level service.","cmdb"],
 ["IRE","CMDB","Identification and Reconciliation Engine for CI matching and authority.","Identification vs reconciliation are separate decisions.","cmdb"],
 ["Security Center","Security","Workspace for hardening findings and security posture of the ServiceNow instance.","Different from Security Operations workflows.","sec"],
 ["Security hardening","Security","Assessment and remediation of platform security settings.","Score is not proof of total security.","sec"],
 ["Shared Responsibility Model","Security","Division of platform/data/security duties between customer and ServiceNow.","SaaS does not eliminate customer access governance.","sec"],
 ["UI Policy","Development","Declarative client form behaviour based on conditions.","Visibility, mandatory and read-only actions; not an ACL.","csa"],
 ["Data Policy","Development","Data integrity rules applicable to broader record operations.","Unlike UI Policy it can help enforce rules beyond classic form interaction.","csa"],
 ["Reverse if false","Development","UI Policy setting to reverse actions when its condition is no longer met.","Affects behaviour after conditions change.","csa"],
 ["Client Script","Development","Client-side JavaScript for UI events such as onLoad/onChange/onSubmit/onCellEdit.","Not a substitute for server-side security.","rule"],
 ["Business Rule","Development","Server-side script executed during record operations or display.","Before, After, Async and Display timing differ.","rule"],
 ["Before Business Rule","Development","Server rule that can modify current before a database action.","Normally no current.update() needed.","rule"],
 ["After Business Rule","Development","Rule for subsequent synchronous work after a database operation.","Often updates related records.","rule"],
 ["Async Business Rule","Development","Rule scheduled for background execution.","Do not depend on immediate completion or previous object.","rule"],
 ["Display Business Rule","Development","Rule run at form display time, useful for g_scratchpad.","Connects server-derived data to client scripts.","rule"],
 ["Update Set","Development","Container tracking supported configuration metadata between instances.","Not business-data migration.","updates"],
 ["GlideRecord","Scripting","Server-side API for querying and updating records.","Distinct from g_form, which interacts with a form.","rule"],
 ["GlideSystem","Scripting","Server-side system API often referenced as gs.","Not a browser-side form API.","rule"],
 ["g_form","Scripting","Client-side form API for reading/changing form values.","UI operations do not inherently enforce security.","rule"],
 ["g_scratchpad","Scripting","Object populated in Display Business Rules for client scripts.","Unlike GlideAjax, it is prepared at display time.","rule"],
 ["GlideAjax","Scripting","Asynchronous client-to-server invocation of suitable Script Includes.","Useful for fetching server-derived data on demand.","rule"],
 ["Script Include","Scripting","Reusable server-side script logic.","Can be called from Business Rules or via properly configured GlideAjax.","rule"]
].map(([k,c,d,t,u])=>({k,c,d,t,u:CSA_DOCS[u]||CSA_DOC_URL,s:[k]}));
const CSA_HIGH_YIELD={};
const CSA_CHEATS=[
 {id:"csa-ui",title:"Personalise vs configure vs customise",intro:"Choose the lowest-impact change that meets the objective.",head:["Requirement","Correct direction","Avoid"],rows:[
 ["Change only your displayed list columns","Personalise list","Adding a new database field"],
 ["Change field layout for a shared form view","Form configuration","User-only list personalisation"],
 ["Change a platform behaviour setting","System property (when documented)","Unnecessary script"],
 ["Prevent unauthorised access to field data","ACL","Hiding field with UI Policy"]
 ],links:[["Official documentation",CSA_DOC_URL]]},
 {id:"csa-access",title:"Roles, UI conditions and ACLs",intro:"A visible module, eligible user and server-authorised record are different checks.",head:["Need","Mechanism","Not a substitute"],rows:[
 ["Assign common permissions to a department","Group carrying roles","Manual role assignment to each employee"],
 ["Restrict field read access","Field/table ACLs","Reference qualifier"],
 ["Require field in a form","UI Policy","ACL"],
 ["Enforce data mandatory on imports/API","Data Policy/server-side validation","Client Script alone"],
 ["Restrict Knowledge article readers","Knowledge user criteria plus relevant roles","Removing a Favorites shortcut"]
 ],links:[["ACL documentation",CSA_DOCS.acl]]},
 {id:"csa-acl",title:"ACL evaluation decision table",intro:"Understand both record-level and field-level authorisation, with Deny-Unless evaluated first.",head:["Condition","Access result","Reason"],rows:[
 ["Matching Deny-Unless fails","Denied","Explicit restriction blocks later Allow-If"],
 ["Matching Deny-Unless succeeds","Continue evaluation","Passing a restriction is not a blanket permission"],
 ["Table access succeeds, field access fails","Field denied","Both requirements matter"],
 ["Role listed, data condition fails","ACL not passed","Applicable ACL tests are combined"],
 ["Reference qualifier excludes record","Not selectable","This does not enforce ACL access"]
 ],links:[["Official ACL rules",CSA_DOCS.acl],["Deny-Unless details",CSA_DOCS.deny]]},
 {id:"csa-import",title:"Import, coalesce and update sets",intro:"Do not conflate record data loads with migrating system configuration.",head:["Situation","Best feature","Trap"],rows:[
 ["Load a CSV into Incident records","Data Source → Import Set → Transform Map","Update Set is not the data loader"],
 ["Update existing records by stable external key","Coalesce on a unique key","Coalesce on a non-unique company name"],
 ["Move a Business Rule to test","System Update Set","Manually rewrite script"],
 ["Review conflicts in target instance","Preview Update Set","Commit without preview"],
 ["Duplicate incoming CI records","IRE identification rules where applicable","Uncontrolled direct insert"]
 ],links:[["Import Sets",CSA_DOCS.import],["Update Sets",CSA_DOCS.updates]]},
 {id:"csa-catalog",title:"Catalog objects and hierarchy",intro:"Identify what the user orders and which internal records fulfil it.",head:["Object","Purpose","Relationship"],rows:[
 ["Catalog item","Request a service","Produces requested item (RITM)"],
 ["Record producer","Create target-table record","Not a standard RITM order"],
 ["Order guide","Bundle related items","Can create multiple RITMs"],
 ["REQ","Parent request","Contains RITMs"],
 ["RITM","Individual requested item","May spawn catalog tasks"],
 ["SCTASK","Fulfilment work","Task associated to a RITM"],
 ["Variable set","Reusable questions","Different from multi-row variable set"]
 ],links:[["Documentation",CSA_DOC_URL]]},
 {id:"csa-vtb",title:"Visual Task Board types",intro:"The main distinction is where the cards and lanes come from.",head:["Board","Cards","Lanes"],rows:[
 ["Freeform","Mixed tasks and personal tasks","Manually managed"],
 ["Flexible","Filtered data from one table","Manually managed"],
 ["Guided","Record data/filter","Field-value-driven"]
 ],links:[["Docs",CSA_DOC_URL]]},
 {id:"csa-rules",title:"Business Rule timings",intro:"Choose the point of execution based on when the effect must occur.",head:["Timing","Use","Caution"],rows:[
 ["Before","Set current fields before save","Avoid current.update() recursion"],
 ["After","Work with related data after record save","Runs synchronously"],
 ["Async","Background processing","No strict immediate completion guarantee"],
 ["Display","Prepare g_scratchpad for form scripts","Not a general update hook"]
 ],links:[["Business Rules",CSA_DOCS.rule]]},
 {id:"csa-automation",title:"Flow, subflow, action and event",intro:"Separate triggering, orchestration and reusable operations.",head:["Construct","Purpose","Important distinction"],rows:[
 ["Flow","Trigger-driven automation","Can call subflows"],
 ["Subflow","Reusable logic with inputs/outputs","No own automatic trigger required"],
 ["Action","Reusable operation","Not a full user-facing process"],
 ["Data pill","Value from earlier step","Feeds later action inputs"],
 ["Event","Signal emitted by platform","Not necessarily an email"],
 ["Notification","User-visible message","May be triggered by event or record condition"]
 ],links:[["Workflow Studio",CSA_DOCS.workflow]]},
 {id:"csa-cmdb",title:"CMDB, CSDM, IRE",intro:"Identify what each architectural layer represents.",head:["Term","Purpose","Contrast"],rows:[
 ["CMDB","Configuration item data and relationships","Not an asset ledger alone"],
 ["CSDM","Standardised application/service model","Not a single table"],
 ["CI","Managed configuration object","May not be a purchased asset"],
 ["Business application","Application portfolio object","Not necessarily a deployed service"],
 ["Application service","Operational service topology","Different from portfolio application"],
 ["IRE identification","Find matching CI","Reconciliation decides update authority"]
 ],links:[["CMDB",CSA_DOCS.cmdb]]}
];
/* Original study guidance: introductory examples; validate release-specific behaviour in a PDI. */
const CSA_LESSON_DEPTH={
 "1.1": ["The platform supplies reusable data, security, navigation and automation capabilities. An application organises a business solution; a module is a navigation entry; a table stores records. A module can point to a list, a form or another destination.","A team needs an incident list, not a new database. First find the existing Incident module and verify permissions before proposing a new table.","Open an Incident list, open one record, and identify the application menu, module, table, record and field.","navigation"],
 "1.2": ["Match the requirement to the capability: Knowledge publishes reusable answers; Service Catalog offers requestable services; Workflow Studio orchestrates work; reporting summarises data; access controls govern protected operations.","A user needs to request a laptop and have approval routed. Use a catalog item and appropriate flow rather than a knowledge article alone.","Find one example of a knowledge article, catalog item and flow. Explain the distinct purpose of each.","csa"],
 "1.3": ["An instance is an isolated ServiceNow environment with its own configuration and data. Development, test and production are normally used for different stages; changes should be validated before promotion. A PDI is a learning environment, not an organisation’s production instance.","A proposed change to incident fields could affect integrations. Try and verify it in a non-production instance before deployment.","Identify your instance URL, release and environment type; create only safe test records in an authorised instance.","csa"],
 "1.4": ["All provides access to available applications and modules; Favorites stores shortcuts; History helps return to previously visited items. Availability and interface details depend on experience and permissions. Scope and update-set selection matter during development.","A user cannot find a module. Check the current UI experience, module configuration and roles rather than assuming the underlying table is missing.","Find an application through All, add a Favorite, revisit it via History and inspect the application scope selector if available.","navigation"],
 "2.1": ["A plugin or application can introduce functionality, tables and dependencies. Availability, installation, activation, licensing and user permissions are separate concerns. Review release notes and dependencies; some activations have limited reversal options.","A feature appears available but cannot be used by a colleague. Check installation, entitlement, required roles and configuration separately.","In a PDI, inspect an available application’s details and dependencies; do not activate a production plugin as an experiment.","install"],
 "2.2": ["Personalisation changes an individual’s experience, for example visible list columns. Configuration changes supported platform settings or behaviour. Customisation generally introduces changes to existing platform behaviour and should be assessed for upgrade impact.","One agent wants a different column order: personalisation is appropriate. Every user needs a new shared behaviour: assess configuration and test its wider effect.","Change your own list columns and compare another user’s view. Inspect a system property without changing production settings.","filters"],
 "2.3": ["Core UI lists and forms, workspaces, Service Portal and Employee Center are different user experiences over platform capabilities. UI Builder builds supported experiences; a portal or workspace is not itself a table.","A form change visible in a classic experience is not automatically proof that a workspace presents the same control. Validate the relevant experience.","Open the same type of work in two available experiences and compare navigation, record data and form presentation.","forms"],
 "3.1": ["Lists show records and columns; filters constrain the result set; sorting changes order and grouping organises rows. Filter conditions can combine AND and OR. A saved filter improves reuse but is not an access-control rule.","To see active incidents assigned to a team, filter on both Active and Assignment group. A filter never grants access to records denied by ACLs.","Build a filter, inspect its breadcrumbs, sort the results, save it if permitted, then verify an authorised user’s view.","filters"],
 "3.2": ["Each list row represents a record and each displayed column a field; a form shows one record. A reference points to a record in another table; related lists show records connected to the current record. Journal fields preserve entries such as work notes.","An Incident has a Caller reference to a user. The displayed user name is distinct from the stored reference identifier.","Open an incident and identify its number, caller, assignment group, activity stream and a related list.","forms"],
 "3.3": ["Form configuration arranges existing fields into views and sections; adding an existing field to a form is not the same action as creating a field in the data dictionary. A view controls presentation, while an ACL controls access.","If managers need a different layout, configure a suitable view. If the business needs a new attribute, assess the data model and dictionary field first.","In a test table, compare changing a form layout with adding a new dictionary field. Verify which changes are visible in different views.","dictionary"],
 "3.4": ["Templates prefill field values. Save, Update, Submit and insert options have different effects and navigation behaviour, which can vary with form and configuration. Check whether an action updates the existing record or creates a new one.","For repeated incidents with the same category, use a template to prefill fields; review them before saving rather than assuming a template enforces data validation.","Apply a test template, inspect the values and compare Save with Update on a disposable record.","forms"],
 "3.5": ["Advanced form design may use sections, formatters, annotations, related lists and view rules. A formatter can render information such as activity; a related list represents related records. Neither automatically creates a new field.","Adding an activity formatter improves visibility; it does not establish permission to read sensitive records. Test the underlying access separately.","Inspect a form’s sections and related lists, then switch views and explain which changes affect presentation versus data.","forms"],
 "3.6": ["Task is a common parent for task-based records. Incident, Problem and Change have distinct processes even where they inherit common fields. Assignment group identifies a group; Assigned to identifies an individual.","A task is assigned to a support group but not a person. It can still represent group work awaiting assignment; do not equate an empty assignee with no group ownership.","Open a test task, inspect assignment group and assignee, and follow the table hierarchy in the schema map.","dictionary"],
 "3.7": ["Visual Task Boards present work as cards and lanes. Freeform boards allow manually organised work; flexible boards use filtered table data with configurable lanes; guided boards derive lanes from a field. Available actions depend on board and access.","When a guided board is driven by state, moving a card may update the underlying state. Verify configured behaviour before treating the move as purely visual.","Create a non-production board, identify its source and lane rule, move a test card and inspect the underlying record.","csa"],
 "3.8": ["Visualisations aggregate and present data; dashboards assemble visualisations. Count, sum and average answer different questions. Always inspect the underlying table, conditions, date range and permissions before interpreting a chart.","A count of incidents measures volume, not average resolution time. Use the appropriate metric and population for the question.","Create a test incident count by state and compare it with a filtered list. Explain any difference in permissions or filters.","csa"],
 "3.9": ["Notifications communicate with recipients using configured triggers and content. An event is a platform signal; a notification may react to an event or to record conditions. Delivery also depends on recipient and notification configuration.","If an expected email does not arrive, check the triggering condition or event, recipients, notification settings and logs before changing the record model.","In a test instance inspect an existing notification’s trigger and recipients, then trace a permitted test event or record update.","csa"],
 "4.1": ["A knowledge base contains articles; categories organise content. Reading and contributing can use different user criteria, and article lifecycle or approval behaviour depends on configuration. Publishing a knowledge article is distinct from ordering an item.","If an employee can find a base but cannot read a particular article, investigate both base and article eligibility and their applicable restrictions.","Create a disposable article in an authorised test base and compare read and contribute access for test users.","knowledge"],
 "4.2": ["A catalog item requests a product or service; a record producer creates a record in a target table; an order guide can coordinate multiple items. REQ is the request, RITM an item within it, and catalog tasks can represent fulfilment work. Variables capture input; variable sets support reuse.","A laptop request with approval and fulfilment is a catalog item scenario. A form whose purpose is to create an Incident can be a record producer.","In a PDI inspect a catalog item and follow a test request through its request, requested item and any fulfilment tasks.","csa"],
 "4.3": ["A flow combines a trigger and actions. Subflows package reusable logic with inputs and outputs; actions perform operations; data pills pass values between steps. Conditions, approvals, execution details and error handling support orchestration and troubleshooting.","A reusable approval process used by several flows can be factored into a subflow. A trigger belongs to the flow that starts the process.","Build a safe test flow, pass a value to a later step using a data pill, run a test and inspect execution details.","workflow"],
 "4.4": ["Virtual Agent delivers guided conversations through topics. A topic can collect input, provide information, invoke configured actions and offer handoff where supported. Interface and authoring names vary by release and entitlement.","A conversational route for an employee to request help is different from a static article; the conversation can link the user to an article or a request.","In an authorised test instance inspect an existing topic’s entry point, questions, outcomes and human-handoff configuration if available.","csa"],
 "5.1": ["Tables contain records; dictionary entries define fields and attributes. An extended table inherits parent fields. A reference connects one record to another; dot-walking follows references to related fields. A sys_id identifies a record independently of its display value.","Incident extends Task. Moving an existing field on a form changes presentation; creating a field changes the schema. A dictionary override changes supported inherited settings on a child table without changing the parent for every sibling.","Use the schema map to inspect Task and Incident; create a test record and trace its caller reference to a user.","dictionary"],
 "5.2": ["Authentication establishes identity; authorisation determines allowed operations. Roles can be assigned through groups. Access-control rules can require roles, conditions or scripts; both record and field rules can matter. Deny-Unless restrictions are evaluated before Allow-If where applicable.","A reference qualifier limits selectable choices and a hidden form field affects presentation; neither substitutes for server-side access control. Test with a user lacking the privileged role.","In a test environment compare an authorised and restricted user, then inspect the relevant ACL and role membership with appropriate elevated access.","acl"],
 "5.3": ["Import Sets stage incoming data; a Transform Map maps staging fields to a target table. Coalesce checks matching keys to identify an existing target record. With normal insert/update behaviour a match can update and a non-match can insert; options and scripts can change this.","A stable unique external ID is a safer matching key than a common display name. Test duplicate and empty keys and reference handling before production imports.","Load a small CSV into a test staging table, map fields, coalesce on a stable ID, re-import an edited row and inspect the target and transform log.","import"],
 "5.4": ["The CMDB models configuration items and their relationships. CSDM provides a standard way to structure service and application data. An asset’s financial or ownership lifecycle and a CI’s operational configuration have different purposes, although records can be related.","IRE identification helps find the correct CI; reconciliation helps govern which sources can update attributes. Use supported IRE paths for relevant CI integrations rather than assuming every direct write is reconciled.","Inspect a sample CI, its class and relationship in a test CMDB. Explain how identification differs from reconciliation.","cmdb"],
 "5.5": ["Security Center helps assess instance security posture and recommended hardening actions. A finding is a signal to investigate; a score is not proof that all security risks are eliminated. Assess dependencies and operational effects before changing controls.","A hardening recommendation can affect an integration. Verify the impact and test a remediation before deploying it broadly.","Inspect available security findings in an authorised non-production instance and record the finding, owner, impact and validation approach.","sec"],
 "5.6": ["SaaS security is shared: ServiceNow manages aspects of the service and infrastructure, while customers remain responsible for their own identities, access configuration, data governance and other obligations defined in their agreement. Specific controls and responsibilities depend on the service.","A vendor-operated platform does not make a customer’s overly broad ACL safe. Review customer-managed roles and sensitive data access.","List three customer-controlled access or data decisions and map each to an owner and a test.","csa"],
 "6.1": ["UI Policies declaratively control form behaviour such as visibility, mandatory and read-only fields. On-load and reverse-if-false settings influence when actions apply. A Data Policy addresses data rules more broadly; validate exact behaviour for each channel and configuration.","A required field on a form may still need server-side enforcement for imports or APIs. Do not use a UI Policy as a security boundary.","Create a test condition that makes a form field mandatory; change the condition and test reversal, then test the corresponding data policy through an appropriate channel.","csa"],
 "6.2": ["Business Rules run on the server around record operations. Before rules can modify the current record before save; After rules run after the operation; Async rules run asynchronously; Display rules can populate g_scratchpad for form use. Order and conditions affect execution.","Use a Before rule to set a current field before the record is saved; do not use current.update() inside the rule merely to persist that change because it can trigger recursion.","In a PDI create a conditioned Before rule on a test table, update a record and inspect the outcome and logs.","rule"],
 "6.3": ["Update Sets capture supported configuration changes for migration, not ordinary operational data. Common workflow: capture and complete at source; retrieve, preview, resolve issues and commit at target. Some records need separate migration methods or extra dependencies.","A Business Rule may be captured as metadata; a set of Incident records should be handled as data rather than assumed to travel with that update set.","Capture a small test configuration in a named update set and inspect its customer updates; only retrieve and commit in an authorised target environment.","updates"],
 "6.4": ["ServiceNow scripting uses JavaScript in different execution contexts. Client scripts can interact with form APIs such as g_form; server-side scripts can use APIs such as GlideRecord and gs. Script Includes package reusable server-side logic; GlideAjax can support suitable client-to-server calls.","A client-side mandatory check can improve form experience but is not sufficient protection for other write paths. Put appropriate enforcement and security on the server.","In a test instance inspect a Client Script and a Business Rule. Identify the execution context, APIs and event for each.","rule"]
};
// Illustrations use invented data and simplified interface sketches, not screenshots of the product.
const CSA_LESSON_VISUALS={
 "3.2":'<h3>Visual example: list and record</h3><p><em>Illustrative example — labels and layout vary by experience.</em></p><div class="svgwrap"><table class="ct"><thead><tr><th>Number</th><th>Short description</th><th>State</th></tr></thead><tbody><tr><td>INC0010123</td><td>Cannot connect to Wi-Fi</td><td>New</td></tr><tr><td>INC0010124</td><td>Printer offline</td><td>In Progress</td></tr></tbody></table></div><p>Each row is an incident record; each column shows a field. Opening the first row displays one record in a form.</p><div class="gtip"><b>Illustrative record form</b><p>Number: INC0010123<br>Short description: Cannot connect to Wi-Fi<br>State: New<br>Caller: Alex Example</p></div><p>The visible name is the reference display value; the reference identifies a user record.</p>',
 "5.1":'<h3>Visual example: records and references</h3><p><em>Invented data; identifiers are shortened for readability.</em></p><div class="svgwrap"><table class="ct"><thead><tr><th>Incident record</th><th>Caller reference</th><th>Priority</th></tr></thead><tbody><tr><td>INC0010123</td><td>User A</td><td>3</td></tr><tr><td>INC0010124</td><td>User B</td><td>2</td></tr></tbody></table></div><div class="svgwrap"><table class="ct"><thead><tr><th>User record</th><th>Display name</th><th>Department</th></tr></thead><tbody><tr><td>User A</td><td>Alex Example</td><td>IT</td></tr><tr><td>User B</td><td>Sam Example</td><td>Finance</td></tr></tbody></table></div><p>The caller field points to a user record; the form can show the display name. Dot-walking follows that reference to a related field such as department. Actual sys_id values are typically 32 hexadecimal characters.</p>',
 "5.3":'<h3>Visual example: import and coalesce</h3><p><em>Example assumes the standard matching behaviour and no scripts changing it.</em></p><div class="svgwrap"><table class="ct"><thead><tr><th>External ID</th><th>Before import</th><th>Incoming row</th><th>After transform</th></tr></thead><tbody><tr><td>EMP-001</td><td>Alex · IT</td><td>Alex · Finance</td><td>Alex · Finance (updated)</td></tr><tr><td>EMP-002</td><td>No match</td><td>Sam · IT</td><td>Sam · IT (inserted)</td></tr></tbody></table></div><p>CSV/data source → staging table → transform map → target table. A coalesce field provides the matching key; test duplicate, missing and empty values.</p>',
 "6.1":'<h3>Visual example: a UI policy</h3><div class="gtip"><b>Illustrative form behaviour</b><p>Condition: State is Resolved<br>Action: Resolution notes becomes mandatory<br>Reverse if false: clear that UI policy action when the condition no longer matches, subject to configuration.</p></div><p>Test both directions in the form. A client form rule is not a substitute for access control or validation for other write paths.</p>',
 "6.2":'<h3>Visual example: before and after</h3><div class="svgwrap"><table class="ct"><thead><tr><th>Step</th><th>Record change</th></tr></thead><tbody><tr><td>User submits</td><td>Test category is Hardware</td></tr><tr><td>Before rule</td><td>Sets a configured field on the current record</td></tr><tr><td>Database save</td><td>The record includes the changed field</td></tr></tbody></table></div><p>The rule runs on the server; test conditions, order and application context. Avoid invoking current.update() inside a rule merely to save its current-field changes.</p>',
 "6.3":'<h3>Visual example: moving configuration</h3><div class="svgwrap"><table class="ct"><thead><tr><th>Source development instance</th><th>Target test instance</th></tr></thead><tbody><tr><td>Capture supported changes → Complete update set</td><td>Retrieve → Preview → resolve issues → Commit</td></tr></tbody></table></div><p>A Business Rule is configuration that can be captured. Incident records are operational data and are not normally migrated by an update set. Some configuration requires additional handling.</p>',
 "6.4":'<h3>Illustrative server-side JavaScript</h3><p>The following example reads a small number of active incident records using the ServiceNow GlideRecord API. It is for an authorised non-production environment, not a direct SQL query.</p><pre style="white-space:pre-wrap;overflow-wrap:anywhere"><code>var incident = new GlideRecord("incident");\nincident.addQuery("active", true);\nincident.setLimit(5);\nincident.query();\nwhile (incident.next()) {\n  gs.info(incident.getValue("number"));\n}</code></pre><p>GlideRecord and gs run on the server. A client script uses client APIs such as g_form; it does not directly use server-side GlideRecord in the same way. Check access and execution context for the chosen script environment.</p>'
};

function csaChapterHTML(d,t){
 return '<p><strong>Domain '+d.n+': '+d.name+' ('+d.w+'% of the official exam).</strong></p><p>'+t.sum+'</p><h3>Know and explain</h3><ul>'+t.know.map(x=>'<li>'+x+'</li>').join('')+'</ul><h3>Understand the concept</h3><p>'+CSA_LESSON_DEPTH[t.id][0]+'</p><h3>Apply it to a scenario</h3><p>'+CSA_LESSON_DEPTH[t.id][1]+'</p>'+(CSA_LESSON_VISUALS[t.id]||'')+'<h3>Try it safely</h3><p>'+CSA_LESSON_DEPTH[t.id][2]+'</p><p><a href="'+CSA_DOCS[CSA_LESSON_DEPTH[t.id][3]]+'" target="_blank" rel="noopener">Official documentation ↗</a> · <a href="'+CSA_GUIDE_URL+'" target="_blank" rel="noopener">Official CSA blueprint ↗</a></p><p><em>Examples are original study guidance. Verify release-specific behaviour and access in an authorised non-production instance.</em></p>';
}
function csaBlueprintChapters(){return CSA_BLUEPRINTS.csa.domains.flatMap(d=>d.tasks.map(t=>({id:t.id,title:t.id+" · "+t.t,html:csaChapterHTML(d,t)})))}
const CSA_GUIDES=[
 {id:"csa-blueprint-mastery",title:"CSA Complete Blueprint Study Guide",sub:"30 focused lessons · every January 2026 subtopic",chapters:csaBlueprintChapters()},
 {id:"csa-study-labs",title:"Hands-on Administration Lab Programme",sub:"Progress from beginner to scenario mastery · practice on a PDI",chapters:[
  {id:"navigation",title:"Lab 1 · Navigate the platform",html:"<p>Open All, find Incident and Users, use Favorites and History, inspect the current application scope and return to Home. Explain why a module might be unavailable to a restricted user.</p>"},
  {id:"schema",title:"Lab 2 · Tables, forms and references",html:"<p>Create a safe custom test table in a Personal Developer Instance. Inspect sys_db_object and sys_dictionary, add a reference field, modify a form view, and compare the change to the underlying schema.</p>"},
  {id:"security",title:"Lab 3 · Role inheritance and ACLs",html:"<p>Create a test group and role, grant the role through the group, and validate record-level and field-level read access using a restricted test user. Compare an ACL with a reference qualifier.</p>"},
  {id:"catalog",title:"Lab 4 · Service Catalog request path",html:"<p>Create a test catalog item with variables. Request it, inspect REQ, RITM and any fulfillment task. Then create a separate record producer and compare its result.</p>"},
  {id:"knowledge",title:"Lab 5 · Knowledge eligibility and lifecycle",html:"<p>Create a test knowledge base, apply Can Read and Can Contribute criteria, publish or request approval for an article, and verify access from two differently permissioned users.</p>"},
  {id:"flows",title:"Lab 6 · Workflow Studio",html:"<p>Create a record-triggered flow with condition and action, then extract reusable logic into a subflow. Run tests, inspect execution details, and diagnose a deliberately failing input.</p>"},
  {id:"import",title:"Lab 7 · Import staging and coalesce",html:"<p>Load a CSV with a stable external key; transform to a safe target table; then import updated values and verify matched records update without duplicates.</p>"},
  {id:"rules",title:"Lab 8 · UI Policy and Business Rule",html:"<p>Configure a UI Policy to make a field mandatory only in a given state. Add a Before Business Rule to enforce a server-side invariant. Compare form behaviour to API and import behaviour.</p>"},
  {id:"migration",title:"Lab 9 · Update Set deployment",html:"<p>Capture tested metadata in a named update set, Complete, retrieve on another authorised instance, Preview, resolve issues and Commit. Confirm no business records were assumed to migrate.</p>"},
  {id:"readiness",title:"Lab 10 · Full mock and gap analysis",html:"<p>Run a fresh 60-question, 90-minute CSA practice exam. Review every incorrect answer and every correct guess. Repeat exercises for weak domains and attempt a different set before increasing difficulty.</p>"}
 ]},
 {id:"csa-exam-facts",title:"Official Exam Facts and Source Trust",sub:"What is verified · how to interpret practice scores",chapters:[
  {id:"official",title:"Official format and score interpretation",html:'<p>The January 2026 official blueprint specifies <strong>60 questions in 90 minutes</strong>, including single-select and select-all questions. Every question is worth one point and multi-select items require every correct choice. <strong>The passing cut score is not published</strong> and may differ from 70%.</p><p>A 90% or 100% score within this practice app is a personal training goal, not a claimed probability of passing. Official course material and product documentation are the examination authorities.</p><p><a href="'+CSA_GUIDE_URL+'" target="_blank" rel="noopener">Open official blueprint</a></p>'},
  {id:"sources",title:"Sources and confidence",html:"<p>Every packaged question is AI-assisted original practice, not copied from a confidential exam or an official ServiceNow assessment. The conceptual lesson notes link to official documentation, but links are not claim-level verification and release-specific behaviour can change.</p><p>Use Welcome to ServiceNow and ServiceNow Administration Fundamentals, then verify configuration in a PDI. Avoid unauthorised dumps.</p>"}
 ]}
];
const CSA_QUESTIONS=[];

/* Every option has its own rationale. IDs remain stable when new sets are appended. */
function addCsaQuestions(entries){
  entries.forEach(([task,stem,choices,correct,explanation,difficulty,doc])=>{
    const a=Array.isArray(correct)?correct:[correct];
    const id="csa"+String(CSA_QUESTIONS.length+1).padStart(3,"0");
    CSA_QUESTIONS.push({id,c2:task,c3:null,m:a.length>1?a.length:0,q:stem,
      o:choices.map(x=>x[0]),a,e:explanation,x:choices.map(x=>x[1]),
      difficulty:difficulty||"medium",u:CSA_DOCS[doc]||CSA_GUIDE_URL,
      provenance:{kind:"original",authoring:"ai-assisted"}});
  });
}
/* Structured decision guides use official primary sources and clearly marked original commentary. */
[
 ["ACL","An ACL controls authorised operations on tables, fields and other protected resources.",["Determine whether the operation is create, read, write, delete or an applicable resource-specific operation.","Table access and field access can both be required to reveal a protected value.","Deny-Unless restrictions are evaluated before Allow-If evaluation."],["Hiding a field is not data security.","Passing one role check does not bypass data conditions and scripts."],"acl",["Reference qualifier","Role","security_admin"]],
 ["Coalesce","Use stable source identifiers to match import records to existing target records.",["Import Set data is transformed through a Transform Map.","A coalesce match normally updates, a non-match inserts.","Several coalesce fields create a combined matching key."],["Without coalesce, imports normally insert records.","A non-unique coalesce key can update the wrong matching target."],"import",["Import Set","Transform Map","sys_id"]],
 ["Update Set","Update Sets capture supported configuration metadata, not ordinary operational business data.",["Complete a set at source; retrieve and preview at the destination before committing.","Resolve preview conflicts before a commit.","Use Import Sets for large structured business-data loads."],["Default Update Set is not intended as your normal deployable feature set.","Not all metadata records are automatically captured."],"updates",["Import Set","Business Rule","UI Policy"]],
 ["Catalog item","A catalog item is a requestable product or service that enters a fulfillment process.",["Requests can contain multiple requested items.","A requested item may produce fulfillment Catalog Tasks.","Variables collect user input without automatically creating table columns."],["A Record Producer creates a target-table record instead.","An Order Guide coordinates several catalog items."],"csa",["Record producer","Order guide","Requested Item"]],
 ["Dictionary override","An override changes applicable inherited field properties on a child table.",["The parent dictionary entry defines inherited field behaviour.","Supported override properties can include mandatory, read-only, default and reference qualifier.","Inspect table inheritance before changing a shared field."],["Editing the parent can affect multiple child tables.","Form presentation alone does not modify dictionary constraints."],"dictionary",["Table extension","Dictionary","Field"]],
 ["UI Policy","A UI Policy declaratively changes form visibility, mandatory and read-only behaviour.",["Conditions determine when actions apply.","Reverse if false can undo actions when conditions cease to match.","On load controls evaluation during initial form load."],["Do not use a UI Policy as a security boundary.","Data Policies/server-side validation address writes outside the form."],"csa",["Data Policy","Client Script","ACL"]],
 ["Business Rule","A Business Rule executes server-side logic around record operations or display.",["Before rules modify current before saving.","After rules support synchronous post-operation actions.","Async rules handle background work; Display rules can populate g_scratchpad."],["Avoid current.update() recursion in a Business Rule.","Client Script is not the same as server-side Business Rule."],"rule",["Client Script","GlideRecord","g_scratchpad"]],
 ["Service Catalog","Service Catalog exposes requestable services and fulfillment workflows.",["Catalog items, Record Producers and Order Guides have different outcomes.","REQ, RITM and SCTASK represent different levels of request fulfillment.","Variable sets allow reuse, MRVS collects repeated rows."],["Do not confuse catalog variables with database fields.","An Order Guide is not a replacement for an individual catalog item."],"csa",["Catalog item","Record producer","Order guide"]],
 ["Workflow Studio","Workflow Studio builds triggered flows, reusable subflows and actions.",["Flows can begin with record, schedule or application triggers.","Data pills map values between steps.","Reusable subflows accept inputs without independently requiring a flow trigger."],["An action is not a whole triggered flow.","Record-triggered flows are not always a substitute for catalog-specific triggers."],"workflow",["Flow","Subflow","Action"]],
 ["Knowledge base","A knowledge base organizes articles and their access rules.",["Reading and contributing have distinct user criteria.","Publishing and retiring may involve configurable approval workflows.","Article visibility can be restricted at both base and article level."],["A Knowledge article is not the Knowledge base itself.","Cannot Read criteria can override applicable Can Read eligibility."],"knowledge",["Knowledge article","Can Read","Can Contribute"]],
 ["CMDB","A CMDB records configuration items and the relationships that support services.",["CI classes extend cmdb_ci.","CI relationships support impact and dependency analysis.","Identification and Reconciliation Engine helps match and govern CI updates."],["CSDM is a broader standard data model, not a separate CI table.","Financial assets and CIs are different concepts."],"cmdb",["CSDM","IRE","Configuration Item"]],
 ["Security Center","Security Center helps identify instance security posture, hardening actions and findings.",["Analyse recommended hardening controls in context.","Validate remediation before applying in production.","Security posture scores are signals, not proof of comprehensive security."],["Security Center is distinct from Security Operations workflows.","Do not apply every hardening action without assessing compatibility."],"sec",["ACL","Shared Responsibility Model"]]
].forEach(([key,one,facts,traps,doc,related])=>{
  const g=CSA_GLOSSARY.find(x=>x.k===key);
  CSA_HIGH_YIELD[key]={one,facts,traps,hook:g?g.t:one,choose:"Use this capability when the described objective matches its purpose.",
    avoid:"Do not substitute an adjacent user-experience or security feature for the stated requirement.",
    limits:"Check the configured release, permissions, licensing and resulting impact.",
    diagram:{nodes:["Requirement",key,"Validated platform outcome"],caption:"Conceptual learning model; actual configuration depends on the instance."},
    related,links:[["Official ServiceNow documentation",CSA_DOCS[doc]||CSA_DOC_URL]]};
});

/* CSA depth pass (November 2026): extra must-know points per January 2026 blueprint objective, written from
 * ServiceNow product documentation and the Administration Fundamentals topic list. Original summaries, not
 * exam content. Appended to each objective's Must know list before the study guide is built.
 */
const CSA_DEPTH={
"1.1":["Everything is a record: modules, forms, ACLs, scripts and notifications are metadata records stored in system tables.","Base tables are extended by application tables: Incident, Problem and Change extend Task; server classes extend Configuration Item (cmdb_ci).","Custom global tables are prefixed u_; scoped application tables are prefixed x_<vendor>_<app>_."],
"1.2":["Name the shared capabilities: Service Catalog, Knowledge, Workflow Studio, Virtual Agent, Platform Analytics, notifications, CMDB, import/integration and Security Center.","Generative AI (Now Assist) features surface inside these capabilities and depend on release, plugins and entitlement.","Mobile apps (Now Mobile for employees, ServiceNow Agent for fulfillers) reuse the same instance data and security."],
"1.3":["Each instance has its own URL (https://<name>.service-now.com), database and configuration; promote changes dev → test → prod.","Releases are named alphabetically (… Xanadu, Yokohama, Zurich, then Australia); upgrades can create skipped records to review where you customised.","A clone copies a source instance (usually production) over a target sub-production instance, with exclusions and preserved data configured.","A free Personal Developer Instance (PDI) from developer.servicenow.com is for learning and is reclaimed if left inactive."],
"1.4":["Next Experience header: All, Favorites, History and Workspaces menus, the contextual app pill, global search and the user (avatar) menu.","Type a table name in the All filter with .list or .do (for example incident.list); .LIST or .FORM opens it in a new tab.","Add Favorites by starring a module or dragging a list breadcrumb or record link to Favorites; favorites can be renamed and given icons and colours.","Use Impersonate user from the avatar menu to test exactly what another user sees, then end impersonation from the same menu.","Global search results still respect ACLs; finding nothing can mean no access rather than no data."],
"2.1":["Application Manager lists ServiceNow products and Store apps (install, update, versions); plugins can also be reached from System Definition > Plugins.","Activating a plugin can activate dependent plugins; Load demo data is optional and best avoided on production.","Store applications are scoped and versioned, so they are updated as a unit rather than edited freely.","Activate and test in sub-production first; many plugins cannot be deactivated once active."],
"2.2":["Personalize List (gear icon) changes only your columns; Configure > List Layout changes the default for everyone.","User preferences live in sys_user_preference; a preference record with System = true sets the default for all users.","System properties live in sys_properties (System Properties modules or sys_properties.list); change them carefully because they are instance-wide.","Brand Next Experience with themes (Theme Builder); classic Core UI branding uses Basic Configuration system properties such as banner image, colours and product name.","Configuration uses supported tools; customising baseline records (for example editing a base script) creates upgrade skipped records you must review."],
"2.3":["Core UI (UI16) is the classic frame of lists and forms; Next Experience is the modern unified header and shell.","Configurable workspaces (for example Service Operations Workspace) are agent experiences built with UI Builder with their own list and form configuration.","Service Portal and Employee Center are self-service portals; Employee Center brings catalog, knowledge and request status into one employee hub.","Now Mobile (employees) and ServiceNow Agent (fulfillers) are the mobile experiences."],
"3.1":["The condition builder supports AND, OR and New criteria (a top-level OR group); breadcrumbs show the filter and clicking one removes the conditions to its right.","Right-click a cell: Show Matching / Filter Out add a condition; Group By groups rows and shows counts per group.","Copy query on the breadcrumb gives the encoded query (for example active=true^priority=1).","Saved filters can be visible to Me, a Group or Everyone; tags can be private, shared with users/groups, or visible to everyone.","Double-click a cell to list-edit; list edits still run ACLs, Business Rules and Data Policies.","Search with * for contains (for example *email) and use relative date operators (on Today, relative after 2 weeks ago)."],
"3.2":["Form header: back arrow, record title, form context menu (Save, Configure, Templates, View, Copy URL, Copy sys_id, Show XML, History) and UI action buttons.","Field indicators: mandatory marker while empty, read-only styling, reference lookup (magnifier) and preview (i) icons.","Form sections can show as tabs or stacked, depending on the Tabbed forms user preference.","Related lists sit at the bottom and show records that reference this one; embedded lists can be edited inside the form.","Work notes are internal (fulfiller only); Additional comments are visible to the caller/requester and can trigger customer notifications."],
"3.3":["Form Builder (Next Experience) and Form Layout (slushbucket) change the form view for every user, not just you.","Form Layout can also create a brand-new field, which IS a schema change (a new dictionary entry).","The Default view is used unless a named view is chosen or a view rule applies.","Configure > Related Lists adds or removes related lists per view.","Each form view's sections and fields are stored as metadata (sys_ui_section / sys_ui_element) and captured in update sets."],
"3.4":["Templates (sys_template) can be personal, shared with groups, or global; applying one fills listed field values but nothing is saved until you save.","Templates can create related child records (next related template) as well as fill fields.","Submit saves a new record and leaves the form; Update saves an existing record and leaves; Save saves and stays.","Insert creates a new record from the current form values (the original is unchanged) and leaves; Insert and Stay creates it and stays on the new record."],
"3.5":["Formatters render non-field elements: Activity, Process flow (stage chevrons), Parent breadcrumbs, CI relations, Approval summary.","Annotations are informational text or separators added in Form Layout or Form Builder.","View rules pick a view automatically by conditions, device type or roles.","Dependent fields filter choices by another field (for example Subcategory depends on Category).","Defined relationships (sys_relationship) can show a related list of records that do not directly reference the parent."],
"3.6":["Task (task) is the base table for Incident, Problem, Change Request, Requested Item, Catalog Task and more; shared fields include Number, State, Priority, Assignment group, Assigned to, Short description, Work notes, Watch list and Approval.","Incident Priority is calculated from Impact and Urgency (priority lookup / data lookup rules).","Assignment rules, data lookup rules or predictive intelligence can set Assignment group automatically.","Approvals (sysapproval_approver) record each approver's decision on a task; SLAs (task_sla) track response and resolution against SLA definitions.","Work queues: My Work, My Groups Work, Assigned to me, and Open - Unassigned."],
"3.7":["Freeform boards hold cards you add manually and lanes you name; Flexible boards come from a list filter with custom lanes, and moving a card does not change the record; Guided boards build lanes from a field and moving a card updates that field.","Open a board from a list via the list context menu: Show Visual Task Board.","Board members share the board; card fields, colours and labels are configurable; Flexible and Guided boards show only records matching the board filter.","Cards still honour ACLs: users only see and move records they can access."],
"3.8":["Platform Analytics brings dashboards, visualizations and indicators into one Next Experience workspace; classic reports (Report Designer) still exist in Core UI.","Visualization types include bar, pie/donut, single score, list, line/time series, heatmap and pivot.","Dashboards are shared with owners, editors and viewers; viewers still only see data their ACLs allow.","Performance Analytics collects indicator scores on a schedule to show trends; a report shows live data as of now.","Reports and dashboards can be scheduled for email delivery."],
"3.9":["A notification has three parts: When to send (record inserted/updated, or event fired, plus conditions), Who will receive (users, groups, users/groups in fields, event parm1/parm2), What it will contain (subject, message, email template).","Events are registered in the Event Registry (sysevent_register) and fired with gs.eventQueue(); events are processed asynchronously from the event queue.","Message variables: ${field}, dot-walked ${caller_id.name}, ${URI_REF} links, and mail scripts ${mail_script:name}.","Weight: when several notifications on the same record go to the same recipient, only the highest weight is sent; weight 0 is always sent.","If Send to event creator is unchecked, the person who caused the change does not get the email, a classic test surprise.","Troubleshoot with System Logs > Emails (sys_email), the email outbox and the instance's email sending properties; users manage their own notification preferences."],
"4.1":["Lifecycle: Draft → Review (approval publish) → Published → Pending retirement → Retired; Instant Publish skips approval.","With versioning, editing a published article checks out a new draft version while the published one stays live.","Valid to sets when an article expires; expired articles drop out of search results.","Feedback: star ratings, helpful yes/no, comments and flagging; flagged articles create feedback tasks for owners.","Article templates (for example How-to or KCS) structure content; Knowledge blocks are reusable content inside articles.","Knowledge base Owner and Managers administer the base; contributors need Can Contribute user criteria.","Agents can create a knowledge draft from an Incident (Knowledge checkbox / Create Knowledge) and attach articles to records."],
"4.2":["Structure: Catalog → Categories → Items; one item can appear in several categories and catalogs.","Variable types include Single line text, Multi line text, Select box, Check box, Yes/No, Reference, Lookup select box, Date/Time, Attachment, Label and Container start/end.","Catalog UI Policies and Catalog Client Scripts act on variables, not table fields, and can apply to an item or a variable set.","User criteria: Available for and Not available for on items and categories; Not available for wins.","Fulfilment is defined by a flow (Workflow Studio) or legacy workflow/execution plan that creates approvals and Catalog Tasks.","Order guide rule base adds items from the first answers; cascade variables pass shared answers to the ordered items.","Requested for allows ordering on behalf of someone else; Order now skips the cart, Add to cart groups items into one Request."],
"4.3":["Flow = trigger + actions and flow logic. Triggers: Record (created, updated, created or updated), Scheduled (daily, weekly, repeat, run once) and Application (for example Service Catalog, inbound email).","Flow logic: If / Else If / Else, For Each, Do the following in parallel, Wait for condition, Wait for a duration, Make a decision, Try (error handling), Go back to, End flow.","Core actions: Create, Update, Look Up and Delete Record, Ask for Approval, Create Catalog Task, Send Notification, Log.","Spokes (Integration Hub) package actions for other systems; some spokes need a subscription.","A flow runs only after it is Activated; Test runs it on a chosen record and Execution details show each step's inputs, outputs and errors.","Run as: System user or the user who initiates the session, which affects what records the flow can access.","Workflow Studio also hosts subflows, actions, playbooks and decision tables; the legacy Workflow Editor still runs older processes."],
"4.4":["Virtual Agent Designer builds topics from nodes: user inputs (text, choice, date), bot responses, utilities (script, decision, topic blocks) and Live agent transfer.","Topic discovery uses keywords, NLU or LLM-based discovery with Now Assist, depending on release and configuration.","Setup topics (Greeting, Closing, Error, Fallback) frame every conversation.","Channels: web client in Service Portal / Employee Center, Microsoft Teams, Slack and mobile.","Live agent transfer hands the conversation to a human through Agent Chat queues.","Topic blocks are reusable pieces of conversation called from several topics."],
"5.1":["System columns on every table: sys_id, sys_created_on, sys_created_by, sys_updated_on, sys_updated_by, sys_mod_count; extended tables also use sys_class_name.","sys_db_object stores table definitions; sys_dictionary field definitions; sys_choice choice lists; sys_documentation labels and hints.","Field types include String, Integer, True/False, Choice, Date/Time, Reference, Journal (Work notes), List (Glide List of references), Document ID and Currency.","Relationships: one-to-many via a Reference field, many-to-many via an m2m table, and multi-value via a List field.","Schema map shows a table's references and extensions; Tables & Columns lists them.","Creating a table can also create an application menu, module and a default user role with ACLs.","Extending a table inherits its fields and ACLs; a child table cannot remove inherited fields, only override their properties."],
"5.2":["Users (sys_user), groups (sys_user_group) and roles (sys_user_role); roles can contain other roles, and group roles are inherited by members.","Best practice: assign roles to groups, not individual users.","ACL types include record (table and field), client_callable_script_include, REST_Endpoint, ui_page and processor; operations include create, read, write, delete and execute.","Most specific match wins: table.field, then parent.field, then *.field for fields; table, parent table, then * for rows. Generic rules are not checked when a more specific rule matches.","Within one ACL, roles, condition and script must all pass; when several ACLs match at the same level, passing any one is enough.","To read a field you must pass the table (row) ACL and the field ACL.","Admin overrides lets admin pass an ACL automatically; debug with Debug Security Rules or Access Analyzer.","snc_internal and snc_external separate internal and external users; the public role allows unauthenticated access."],
"5.3":["Steps: Load Data (creates the import set table from a data source) → Create Transform Map → Auto Map Matching Fields or Mapping Assist → set coalesce → Run Transform.","With several coalesce fields, all of them must match (AND) for an update; otherwise a new record is inserted.","Transform scripts: onStart, onBefore, onAfter, onComplete, onChoiceCreate, onForeignInsert, onReject; setting ignore = true skips a row.","Choice action and reference field handling: create, ignore or reject when a value does not exist.","Row results: Inserted, Updated, Ignored, Skipped, Error; review the Import log and Transform history.","Data sources: files (CSV, Excel, XML, JSON), JDBC (may need a MID Server), LDAP, ServiceNow REST (Integration Hub) and custom scripts.","The Import Set Deleter job removes import sets older than 7 days by default.","Load foundation data (users, groups, locations, companies) before records that reference it."],
"5.4":["CI classes extend cmdb_ci (for example Computer → Server → Linux Server); CI Class Manager manages classes, attributes and identification rules.","Relationship types such as Depends on::Used by and Runs on::Runs; dependency views show upstream and downstream impact.","CMDB is populated by Discovery (with a MID Server), Service Mapping, Service Graph Connectors and imports through the IRE.","CMDB Health scores completeness, correctness (duplicates, orphans, staleness) and compliance.","CSDM separates foundation data (users, groups, locations, companies), business applications, application services, technical services and the business services/offerings people consume.","Business application = portfolio record; application service = the deployed, running instance of it.","Asset (alm_asset) tracks financial and contractual lifecycle; the CI tracks operational state; models link them."],
"5.5":["ServiceNow Security Center replaces the legacy Instance Security Center.","Overview shows the hardening compliance score; recalculate on demand or monthly (SC - Calculate Compliance Monthly).","Security metrics (65+) track sessions, exports, data classification and more, with targets and thresholds.","The security scanner runs scan suites (for example the access-controls auditor) on demand or on a schedule, supports custom checks and can compare two scans.","The Security posture dashboard covers users, login protection (failed logins, privileged accounts without MFA), instance hardening, trends and data protection.","Hardening settings list priority and potential impact; test changes in sub-production before production."],
"5.6":["ServiceNow: data centres, physical and network security, platform availability, platform patching, instance backups and new releases.","Customer: users and roles, ACLs, authentication (SSO/MFA), data classification and retention, integrations and credentials, configuration, customisations and upgrade testing.","Shared: encryption choices, compliance evidence, incident response and scheduling upgrades within the support policy."],
"6.1":["UI Policy fields: Table, Conditions, Global (all views) or a specific View, On load, Reverse if false, Inherit (applies to child tables) and Order.","Each UI Policy Action sets Mandatory, Visible and Read only to True, False or Leave alone, and can clear the value.","Run scripts: Execute if true / Execute if false add client-side script to a policy.","onLoad Client Scripts run before UI Policies; when UI Policies conflict, the higher Order runs later and wins.","A mandatory field that is empty cannot be hidden or made read-only; mandatory takes precedence.","A Data Policy enforces mandatory/read-only on the server for imports, web services and forms; a UI Policy can be converted to a Data Policy."],
"6.2":["When: before, after, async, display. Actions: insert, update, delete and query (a before-query rule restricts which rows any query returns).","When to run tab: filter conditions and role conditions; Advanced shows the Condition field and script.","Order: lower numbers run first (default 100).","Actions tab (no code): set field values, add a message, abort action.","current.setAbortAction(true) in a before rule stops the database operation.","previous holds the values before the update (update rules only)."],
"6.3":["sys_update_set is the container; sys_update_xml holds one customer update per changed object, always the latest version.","Each user has one current update set per application scope; changes in a scope go to that scope's update set.","Do not move the Default update set; create named sets.","Merge update sets combines several into one; batch update sets group a parent and children to preview and commit together.","Retrieve from a remote instance through an Update source, or import an exported XML file.","Preview problems: accept remote update, skip remote update, or fix the missing dependency; then commit.","A committed update set can be backed out to undo its changes.","Business data (incidents, users, groups, CIs) is not captured; move data with import sets or XML export/import."],
"6.4":["Client Script types: onLoad, onChange, onSubmit (return false to cancel) and onCellEdit (list editing).","Client APIs: g_form (getValue, setValue, setMandatory, setDisplay/setVisible, setReadOnly, clearValue, addInfoMessage, showFieldMsg), g_user (userName, hasRole) and g_scratchpad.","Server APIs: GlideRecord (addQuery, addEncodedQuery, query, next, get, insert, update, deleteRecord, getValue, setValue) and gs (getUserID, getUserName, hasRole, addInfoMessage, eventQueue, info).","Script Include = reusable server code; Client callable (extends AbstractAjaxProcessor) lets GlideAjax call it from the browser.","Other places scripts run: Scripts - Background, fix scripts, scheduled jobs, UI actions, Business Rules and transform scripts.","Debug with the Script Debugger, System Logs (gs.info) and the browser JavaScript log; avoid synchronous client GlideRecord, use GlideAjax."]
};
CSA_BLUEPRINTS.csa.domains.forEach(d=>d.tasks.forEach(t=>{if(CSA_DEPTH[t.id])t.know=t.know.concat(CSA_DEPTH[t.id])}));
CSA_GUIDES[0].chapters=csaBlueprintChapters();

/* Original CSA practice questions: navigation, configuration, collaboration.
 * Scenarios and distractors authored for learning, not copied from any exam.
 */
addCsaQuestions([
["1.1","A new administrator is looking at Incident records. Which statement correctly describes a table and a record?",[
["A table contains records with fields; each record is one row.","Correct: a table defines a structured collection and a record is an instance."],
["A record is a collection of all application modules.","Incorrect: application navigation modules are not database rows."],
["A table is an individual form section.","Incorrect: a form section is presentation metadata."],
["A field is a complete application.","Incorrect: a field is an attribute on a record."]
],0,"Tables organise records and fields; the UI can show the same underlying records in lists and forms.","low","dictionary"],
["1.1","An organisation wants to expose a new process to employees. Which TWO statements correctly describe the platform relationship? (Select TWO.)",[
["Applications can share workflow and security capabilities provided by the Now Platform.","Correct: they reuse platform services."],
["An application must have its own isolated database instance.","Incorrect: tables and records can be shared or referenced on the same platform instance."],
["Application menus and modules help users navigate to features.","Correct: menus group navigation destinations."],
["A module is automatically a database table.","Incorrect: modules are navigation entries and can link to many destinations."],
["A record is the same as an application.","Incorrect: a record is one instance of structured table data."]
],[0,2],"The Now Platform supplies shared capabilities; navigation structures expose applications but do not define the underlying data model.","medium","navigation"],
["1.1","An administrator adds a module for an existing Incident list. What happens to the Incident database table?",[
["The table is recreated with an additional column.","Incorrect: adding a navigation module does not change the table schema."],
["The module provides another navigation entry to existing functionality.","Correct: navigation can expose a pre-existing list."],
["All Incident records move into the module.","Incorrect: modules are not storage containers."],
["Every user automatically receives permission to read Incidents.","Incorrect: navigation visibility and ACL permissions are distinct."]
],1,"A module is navigation metadata. It neither duplicates a table nor grants record access.","low","navigation"],
["1.2","Which capability is the best match for automating approval and fulfilment of a recurring equipment request?",[
["Workflow Studio with an appropriate Service Catalog request process.","Correct: catalog and workflow capabilities automate approvals and fulfilment."],
["Favorites in the navigation header.","Incorrect: Favorites only preserve navigation shortcuts."],
["A list sort order.","Incorrect: sorting presents records rather than performing automation."],
["A dictionary field label change.","Incorrect: a field label does not coordinate approval logic."]
],0,"Use catalog and workflow capabilities for request orchestration rather than navigation or presentation mechanisms.","low","workflow"],
["1.2","A manager wants employees to find answers without contacting support. Which TWO platform capabilities directly support this? (Select TWO.)",[
["Knowledge Management to publish searchable articles.","Correct: knowledge articles provide self-service answers."],
["Service Portal or Employee Center to expose self-service content.","Correct: these experiences can surface knowledge and requests."],
["The System Dictionary to define record columns.","Incorrect: schema metadata does not itself present knowledge to end users."],
["Update Sets to track metadata changes.","Incorrect: Update Sets move configuration between instances."],
["Security Center to create CI dependency maps.","Incorrect: Security Center focuses on security posture."]
],[0,1],"Knowledge content plus an employee-facing self-service experience reduces repetitive manual support.","low","knowledge"],
["1.2","A feature is installed on an instance but an ordinary user cannot open it. What is the most appropriate initial explanation?",[
["Installed functionality and access permission are separate concerns.","Correct: roles, criteria or entitlements may constrain access."],
["Installing a plugin deletes the user's roles.","Incorrect: installation does not inherently remove roles."],
["Every feature requires a completely new ServiceNow instance.","Incorrect: multiple applications can run in one instance."],
["All applications must be visible in History before use.","Incorrect: History records visits, not entitlement."]
],0,"Feature installation does not automatically mean that every user is authorised to use it.","medium","install"],
["1.3","A team needs to trial a new ACL restriction. Where should it first validate the change?",[
["Directly in production to test realistic data.","Incorrect: an untested ACL may block legitimate business operations."],
["In an authorised non-production environment using restricted test users.","Correct: protect production and verify effective access."],
["Only in a slide deck; execution testing is unnecessary.","Incorrect: ACL interactions are context-dependent and need testing."],
["By changing a Favorites shortcut.","Incorrect: Favorites does not affect security rules."]
],1,"A developer/test instance permits realistic validation without risking production access.","low","acl"],
["1.3","Which TWO statements about ServiceNow instances are correct? (Select TWO.)",[
["Development, test and production instances can have different data and configuration.","Correct: environments are separate and may intentionally differ."],
["An instance is exactly one module in All.","Incorrect: one instance hosts many modules and applications."],
["A Personal Developer Instance can be used for authorised experimentation.","Correct: the PDI supports hands-on practice."],
["Changing a form on a development instance always modifies production immediately.","Incorrect: configuration migration is separately controlled."],
["An instance is another name for an individual Incident record.","Incorrect: an instance is an environment."]
],[0,2],"An instance is a running platform environment, distinct from navigation and records.","low","csa"],
["1.3","Why should an administrator validate updates after a platform upgrade?",[
["Release changes can affect configuration and user experiences.","Correct: regressions may arise from release-dependent behaviour."],
["An upgrade always deletes every custom table.","Incorrect: this is not the standard purpose or expected result of an upgrade."],
["All Business Rules become Client Scripts.","Incorrect: execution contexts remain distinct."],
["Every user's roles are changed to admin.","Incorrect: an upgrade does not automatically grant unrestricted admin."]
],0,"Release regression testing confirms compatibility of applications, workflows and security settings.","medium","csa"],
["1.4","Where should an administrator generally look first to find an application module by name in Next Experience?",[
["All and its navigation search.","Correct: All is used for navigating applications and modules."],
["The Activity stream on an unrelated Incident.","Incorrect: Activity displays record events."],
["The dictionary of the User table.","Incorrect: dictionary stores schema definitions."],
["The import staging table.","Incorrect: staging contains data awaiting transformation."]
],0,"All provides application/module navigation; Favorites and History serve different purposes.","low","navigation"],
["1.4","A user opened a record yesterday and wants a quick path back; which feature is designed for recently visited locations?",[
["History.","Correct: History reflects recent navigation."],
["Update Sets.","Incorrect: metadata migration containers are not navigation history."],
["Coalesce.","Incorrect: coalesce is an import matching mechanism."],
["ACL Debugger.","Incorrect: ACL debugger diagnoses authorisation."]
],0,"History returns to prior destinations, while Favorites stores intentionally bookmarked shortcuts.","low","navigation"],
["1.4","A configured module is visible to an administrator but not to an agent. Which TWO checks are relevant? (Select TWO.)",[
["Confirm the module's role or visibility restrictions.","Correct: module access may require configured roles."],
["Confirm the user's effective roles and membership.","Correct: granted roles can determine visibility."],
["Rebuild the Incident database with no records.","Incorrect: module visibility is not a reason to recreate a database table."],
["Assume the user has read access because the administrator has it.","Incorrect: effective permissions differ by principal."],
["Remove the user's History entries.","Incorrect: History is unrelated to authorisation."]
],[0,1],"Diagnose module visibility and effective roles independently from record ACLs.","medium","acl"],
["2.1","An administrator is about to activate a plugin in production. Which action is most appropriate?",[
["Review its dependencies, reversibility and entitlement and validate in non-production.","Correct: some activations have dependencies and cannot be undone."],
["Assume every plugin can be uninstalled without consequences.","Incorrect: some cannot be uninstalled."],
["Use an import Transform Map instead of activating the plugin.","Incorrect: import maps do not install features."],
["Disable all ACLs before installing the plugin.","Incorrect: there is no general requirement to weaken security."]
],0,"Application Manager and official installation guidance distinguish installed, available, required dependencies and entitlement.","medium","install"],
["2.1","Which TWO statements about installed ServiceNow applications are correct? (Select TWO.)",[
["Applications may add roles, tables and modules.","Correct: application installation can provision varied resources."],
["Installation means every user gets every application role.","Incorrect: user authorisation is separate."],
["Store applications may require a valid entitlement.","Correct: availability can depend on licensing or entitlement."],
["All plugins are safely removable with no dependencies.","Incorrect: uninstallability and dependencies vary."],
["A module can install a plugin by changing its label.","Incorrect: navigation label changes are not installation."]
],[0,2],"Installation, entitlement and effective user access must be checked separately.","medium","install"],
["2.1","A support agent reports that a newly licensed feature does not appear in Application Manager as installed. What is the safest conclusion?",[
["A license or entitlement and the actual installation state are separate.","Correct: availability does not prove feature installation."],
["Every licensed feature installs automatically.","Incorrect: some require explicit installation or activation."],
["The agent must be using a different table view.","Incorrect: a form view does not establish installation state."],
["The database's sys_id values are invalid.","Incorrect: no evidence relates to record IDs."]
],0,"Verify what is installed or activated instead of assuming entitlement automatically activates functionality.","low","install"],
["2.2","A user wants to reorder only their own Incident list columns. What should they use?",[
["List personalisation.","Correct: this is a presentation preference."],
["Add new dictionary fields in sys_dictionary.","Incorrect: that changes the table schema."],
["An ACL denying other users the columns.","Incorrect: not a personalisation mechanism."],
["A Transform Map.","Incorrect: Transform Maps move data into target tables."]
],0,"Changing the user's visible columns need not affect schema or other users.","low","filters"],
["2.2","A platform administrator needs a documented application-wide toggle that influences behaviour. What should they examine?",[
["A system property used by the capability.","Correct: system properties provide platform/application configuration."],
["An individual's Favorites list.","Incorrect: a shortcut list is personal navigation."],
["An arbitrary new sys_id.","Incorrect: sys_id identifies a record, not a general configuration switch."],
["Changing a record Number label.","Incorrect: a label does not implement a platform switch."]
],0,"Use documented system properties when they support the needed configuration and assess impact.","medium","csa"],
["2.2","Which TWO statements distinguish personalisation and platform configuration? (Select TWO.)",[
["A user's list layout can be personalised without adding database columns.","Correct: changing displayed columns affects presentation."],
["A shared form view can be configured to present fields in a specific order.","Correct: form configuration affects a view for eligible users."],
["Every user preference creates a new table.","Incorrect: preferences do not generally change schema."],
["Changing a display preference bypasses record ACLs.","Incorrect: UI preferences do not override authorisation."]
],[0,1],"Presentation changes and security/database changes are separate concepts.","medium","forms"],
["2.3","Which interface is principally designed as an employee-facing hub for services and knowledge?",[
["Employee Center.","Correct: Employee Center is an employee-facing self-service experience."],
["System Dictionary.","Incorrect: dictionary is technical metadata."],
["ACL Debugger.","Incorrect: this diagnoses access checks."],
["Schema map.","Incorrect: schema map visualises table relationships."]
],0,"Employee Center surfaces self-service services and knowledge content.","low","csa"],
["2.3","A developer customises a form in Core UI. What must be verified before assuming the same experience in a Configurable Workspace?",[
["Whether that workspace supports and uses the same configuration.","Correct: UI experiences can differ."],
["That the browser History is empty.","Incorrect: History has no bearing on workspace form behaviour."],
["That all users have the admin role.","Incorrect: granting admin is neither necessary nor appropriate."],
["That the table is no longer in the database.","Incorrect: a workspace still uses underlying data."]
],0,"Core forms, Workspaces and portals may have distinct component configurations and support.","medium","forms"],
["2.3","Which TWO statements about the platform's user interfaces are true? (Select TWO.)",[
["Configurable Workspaces are purpose-built operational experiences.","Correct: workspaces surface task-focused user journeys."],
["UI Builder supports authoring configurable experiences.","Correct: it is an experience-building capability."],
["Employee Center is an ACL operation.","Incorrect: it is a user-facing application/experience."],
["A classic form view can never display a record also used in a Workspace.","Incorrect: both may present shared underlying records."],
["A Service Portal is the same thing as an Import Set staging table.","Incorrect: they are unrelated features."]
],[0,1],"The same underlying platform can expose distinct experiences for different audiences.","medium","navigation"],
["3.1","An administrator filters active incidents where Priority is 1 OR Priority is 2, while State must be In Progress. Which expression matches the requirement?",[
["State = In Progress AND (Priority = 1 OR Priority = 2).","Correct: State applies to both alternatives."],
["(State = In Progress AND Priority = 1) OR Priority = 2.","Incorrect: the last branch allows Priority 2 records in other states."],
["State = In Progress OR Priority = 1 OR Priority = 2.","Incorrect: this admits too many records."],
["State = In Progress AND Priority = 1 AND Priority = 2.","Incorrect: a single Priority normally cannot simultaneously equal two values."]
],0,"Parentheses matter: use conjunction for mandatory conditions and grouped alternatives for disjunctions.","high","filters"],
["3.1","A user saves a list filter selecting records assigned to their group. Does this filter enforce access control?",[
["No. ACLs and applicable security controls enforce access independently.","Correct: list filters constrain retrieval but are not security boundaries."],
["Yes. Users outside the group are automatically denied by the filter.","Incorrect: saved filters do not implement ACL enforcement."],
["Yes, but only after being added to Favorites.","Incorrect: Favorites does not change permissions."],
["No, because a filter always returns every record in the table.","Incorrect: a filter does restrict the displayed result set."]
],0,"Filters restrict which results are shown to the user; they do not secure those records against other access paths.","medium","acl"],
["3.1","Which TWO actions change how a list displays records without adding database fields? (Select TWO.)",[
["Sort by Updated descending.","Correct: sorting changes record order."],
["Group records by Assignment group.","Correct: grouping reorganises the presentation."],
["Create a new column in sys_dictionary.","Incorrect: this adds a real field."],
["Delete the table's ACLs.","Incorrect: this changes security."],
["Run a coalesced import.","Incorrect: that changes record data."]
],[0,1],"Sorting and grouping alter the view of existing data, not its schema.","low","filters"],
["3.1","A team needs to organise some records using informal labels for later reference. Which feature fits?",[
["Tags.","Correct: tags categorise records for organisation."],
["System Update Sets.","Incorrect: they capture configuration changes."],
["Dictionary overrides.","Incorrect: those specialise inherited field definitions."],
["Deny-Unless ACLs.","Incorrect: those restrict security access."]
],0,"Tags help organise records without redefining their underlying fields or permissions.","low","filters"],
["3.2","A support agent opens a form and sees a list of tasks associated with the selected record. What is this?",[
["A related list.","Correct: it displays related records."],
["A new sys_id field.","Incorrect: sys_id is a record identifier."],
["A Transform Map.","Incorrect: this maps staged imported data."],
["A plugin installation wizard.","Incorrect: this manages installation."]
],0,"Related lists present relationships to other records from a parent form.","low","forms"],
["3.2","Which TWO statements about standard form fields are correct? (Select TWO.)",[
["A reference field can link a Caller to a sys_user record.","Correct: reference fields hold relationships to records."],
["A form usually displays one current record.","Correct: forms operate on a record."],
["A Choice field must create a new user record for each option.","Incorrect: choices are configured values."],
["A form section always creates a new database table.","Incorrect: sections organise presentation."],
["A related list is a global permission grant.","Incorrect: it exposes related data subject to security."]
],[0,1],"Form components present existing fields, data types and relationships.","low","dictionary"],
["3.2","An agent needs to add an internal troubleshooting update to an Incident. Which field is usually appropriate?",[
["Work notes.","Correct: work notes are intended for internal fulfilment communication."],
["Additional comments as a default public update.","Incorrect: additional comments may be visible to requesters."],
["The sys_id.","Incorrect: the identifier should not be edited for narrative updates."],
["The parent table Name.","Incorrect: changing schema metadata is not recording progress."]
],0,"Choose Work notes for internal activity rather than a requester-facing comments field.","medium","dictionary"],
["3.3","The Short description field exists on Incident but is absent from a particular form view. What is the least invasive appropriate change?",[
["Add the existing field to that form view.","Correct: form configuration can display an existing field."],
["Create another Short description column in the database.","Incorrect: this duplicates field semantics."],
["Remove the Incident table inheritance.","Incorrect: unrelated and risky schema change."],
["Import the field values into a new table.","Incorrect: not required to display an existing field."]
],0,"Form configuration modifies presentation without creating a new database column.","low","forms"],
["3.3","A field is hidden with a form layout configuration. Which statement is most accurate?",[
["It may still be accessible through other authorised interfaces; enforce restrictions with ACLs.","Correct: presentation is not security."],
["Every REST API call is automatically denied.","Incorrect: hiding a field does not create server-side authorisation."],
["The field has been permanently removed from sys_dictionary.","Incorrect: changing the form view does not delete field metadata."],
["Every user loses the field's existing value.","Incorrect: display layout does not erase record values."]
],0,"Security restrictions require appropriate ACL enforcement across access paths.","medium","acl"],
["3.3","Which TWO tasks are typical form-configuration operations rather than table-schema changes? (Select TWO.)",[
["Reorder existing form sections.","Correct: rearrangement affects presentation."],
["Add an existing related list to the form.","Correct: related lists can be configured at the form layer."],
["Add a new String field to sys_dictionary.","Incorrect: this changes the schema."],
["Extend Task with a new child table.","Incorrect: this adds schema structure."],
["Change a column's database storage type.","Incorrect: this is a schema operation."]
],[0,1],"Form configuration primarily manages which existing elements appear and how.","medium","forms"],
["3.4","A team handles repetitive Incidents with the same initial fields. Which feature is designed to populate these common values?",[
["Form template.","Correct: templates apply predefined field values."],
["Table extension.","Incorrect: this defines inherited schema."],
["Schema map.","Incorrect: it visualises relationships."],
["Update Set preview.","Incorrect: this validates migration metadata."]
],0,"Form templates standardise common values without changing the view or schema.","low","forms"],
["3.4","An administrator is on an existing record form and wants to save changes without navigating away. Which common action fits?",[
["Save.","Correct: Save typically persists while remaining on the form."],
["Insert.","Incorrect: Insert creates a new record."],
["Delete.","Incorrect: Delete removes the record."],
["History.","Incorrect: History is navigation, not a save action."]
],0,"Common Core UI Save and Update actions have different navigation outcomes, subject to configuration.","low","forms"],
["3.4","A user selects Insert and Stay from an eligible form context menu. What is the intended outcome?",[
["Create a new record and remain on its form.","Correct: the action inserts while keeping the form open."],
["Update every record in the table.","Incorrect: Insert and Stay is not bulk editing."],
["Delete the current record and its children.","Incorrect: insertion does not delete."],
["Move a completed Update Set to production.","Incorrect: unrelated deployment operation."]
],0,"Insert and Stay creates a record without navigating back to the list.","medium","forms"],
["3.5","A user wants the activity stream on an Incident form. Which form element is designed for this?",[
["Activity formatter.","Correct: formatters display specialised form content."],
["A coalesce field.","Incorrect: coalesce handles import matching."],
["A User Criteria record.","Incorrect: eligibility is unrelated to form activity display."],
["An application's scope name.","Incorrect: scope concerns app boundaries."]
],0,"Formatters display elements beyond ordinary one-field-one-control data fields.","medium","forms"],
["3.5","Which TWO statements about views and related lists are accurate? (Select TWO.)",[
["A table can support multiple form views.","Correct: different experiences can display different arrangements."],
["A related list may present records connected by a reference relationship.","Correct: it presents related records."],
["Every form view creates its own copy of the record.","Incorrect: multiple views can present the same underlying record."],
["Related lists override all table ACLs.","Incorrect: access control remains in effect."],
["Form annotations create new CMDB CI classes.","Incorrect: annotations are presentation aids."]
],[0,1],"Views and related lists alter presentation, not the fundamental storage or security model.","medium","forms"],
["3.5","An administrator adds a useful informational annotation to a form. What is the expected effect?",[
["Extra explanatory presentation content appears on the form.","Correct: annotations supply guidance."],
["A new scheduled data import automatically runs.","Incorrect: annotations do not trigger import jobs."],
["Every field becomes read-only at the database level.","Incorrect: form annotations do not enforce data permissions."],
["A new Service Catalog request is placed.","Incorrect: annotations do not submit catalog orders."]
],0,"An annotation improves form usability without introducing a new data-processing workflow.","low","forms"],
["3.6","An Incident has Assignment group set to Network Support while Assigned to is empty. Which statement best explains the state?",[
["The group owns the work, but no individual assignee has been selected.","Correct: group assignment and individual assignment are separate fields."],
["No assignment of any kind exists.","Incorrect: the group field is populated."],
["The Incident has automatically become a Problem.","Incorrect: assignment does not change the task class."],
["Every group member now has a distinct Incident copy.","Incorrect: one record can be assigned at group level."]
],0,"An Incident can be routed to a group before an individual is assigned.","low","dictionary"],
["3.6","Which TWO tables inherit Task-like fields in typical ITSM applications? (Select TWO.)",[
["Incident.","Correct: Incident extends Task."],
["Change Request.","Correct: Change Request is task-derived."],
["sys_properties.","Incorrect: system properties are configuration metadata."],
["sys_user_group.","Incorrect: user groups are identity/organisation records."],
["sys_dictionary.","Incorrect: dictionary entries describe fields."]
],[0,1],"Task-derived tables inherit common task fields while introducing specific process fields.","medium","dictionary"],
["3.6","Why is Problem Management not interchangeable with Incident Management?",[
["Problem Management investigates underlying causes; Incident focuses on restoring a disrupted service.","Correct: the processes have different goals."],
["Problem is merely a different Incident form view.","Incorrect: Problem and Incident are distinct task-related record types."],
["Incident cannot reference any configuration item.","Incorrect: Incident commonly links a CI."],
["Only Problems can be assigned to users.","Incorrect: Incidents are also assignable."]
],0,"Shared Task inheritance does not mean identical process semantics.","medium","dictionary"],
["3.7","A manager wants a board based on a filter of Incident records, but wants freely named lanes unrelated to a field. Which board type should be used?",[
["Flexible Visual Task Board.","Correct: filtered source and configurable lanes."],
["Guided Visual Task Board.","Incorrect: Guided lanes are derived from field values."],
["System Update Set.","Incorrect: it is not a task board."],
["Database view.","Incorrect: a database view is for joined read-only data."]
],0,"Flexible boards select records by filter while allowing manually configured lanes.","medium","csa"],
["3.7","Which TWO statements about Visual Task Boards are correct? (Select TWO.)",[
["Freeform boards can mix tasks and personal tasks.","Correct: Freeform membership is manually managed."],
["Guided board lanes are derived from record field values.","Correct: Guided derives lanes from data."],
["Flexible boards require lanes to reflect an unchangeable State choice.","Incorrect: Flexible lanes can be custom."],
["A board card is always a newly inserted database table.","Incorrect: cards represent task records or personal tasks."],
["Creating a board changes every user's ACLs.","Incorrect: board creation does not grant blanket security."]
],[0,1],"Board type determines both source record selection and lane mechanics.","medium","csa"],
["3.7","An agent drags an Incident card from New to In Progress on a Guided board whose lanes represent State. What may happen?",[
["The underlying State value may be updated.","Correct: field-driven lanes can write back to the record."],
["A duplicate Incident table is created.","Incorrect: moving a card is not schema creation."],
["Every other Incident is assigned to the agent.","Incorrect: one card movement is not mass assignment."],
["A new Update Set is necessarily completed.","Incorrect: board operations do not automatically complete update sets."]
],0,"Guided boards bind lane membership to field values, so moving cards can modify data.","medium","csa"],
["3.8","A dashboard designer wants to show the number of incidents by assignment group. Which calculation should the visualization use?",[
["Count of Incident records, grouped by Assignment group.","Correct: this aggregates record counts per group."],
["Sum of sys_id values.","Incorrect: identifiers are not meaningful numerical measures."],
["Concatenate all descriptions into one label.","Incorrect: this is not a per-group measure."],
["Update all Incident priorities.","Incorrect: visualization should not mutate source records."]
],0,"For a distribution chart, use a count aggregation with the relevant group-by dimension.","low","csa"],
["3.8","Which TWO statements about Platform Analytics are accurate? (Select TWO.)",[
["Visualizations can be collected on dashboards.","Correct: dashboards aggregate visual elements."],
["A user's underlying data access can affect what the user sees.","Correct: the platform enforces relevant permissions."],
["A legacy Core UI report is always natively interchangeable with every modern Platform Analytics visualization.","Incorrect: reporting experiences and widget types differ."],
["Every visualization must modify the underlying record data.","Incorrect: visualizations consume or aggregate data."],
["Dashboards are a substitute for ACLs.","Incorrect: reporting presentation is not authorisation."]
],[0,1],"Dashboards present permitted data through supported visualization components.","medium","csa"],
["3.8","A supervisor asks whether a single current total and a historical trend are the same measurement. Which answer is best?",[
["No. A current aggregate and time-series trend answer different analytical questions.","Correct: a snapshot is not the same as a historical trajectory."],
["Yes. All charts are necessarily historical.","Incorrect: many visualizations report current aggregated values."],
["Yes. A dashboard has exactly one fixed metric.","Incorrect: dashboards can contain multiple visualizations."],
["No, because only reports can read records.","Incorrect: Platform Analytics can visualise platform data."]
],0,"Select measures and time dimensions based on the decision the user needs to make.","medium","csa"],
["3.9","A Business Rule generates a named platform event on an Incident. Does that alone ensure an email is sent?",[
["No. An event must have appropriate downstream notification configuration to send an email.","Correct: event and notification are distinct."],
["Yes. Every event automatically sends exactly one email to admin.","Incorrect: events can have different consumers or none."],
["Yes, but only if the Incident is a child of Knowledge.","Incorrect: not a prerequisite."],
["No, because events cannot be used by notifications.","Incorrect: event-triggered notifications are supported."]
],0,"An event can initiate notification processing but does not itself guarantee an outbound message.","medium","csa"],
["3.9","Which TWO attributes can be used when configuring a notification? (Select TWO.)",[
["The condition or event that triggers it.","Correct: notifications depend on a defined trigger."],
["Recipients or recipient fields.","Correct: the notification must determine whom to contact."],
["A mandatory new database instance for each email.","Incorrect: emails do not require separate instances."],
["Replacement of every table ACL.","Incorrect: notification configuration is not blanket security."],
["A CMDB parent class to store each email's subject.","Incorrect: email subjects are configured directly."]
],[0,1],"Notification design requires trigger and recipient configuration, along with message content.","low","csa"],
["3.9","A manager asks for an email to be sent when Incident Priority changes to 1. What is the appropriate pattern?",[
["Configure a relevant record-triggered notification with conditions and recipients.","Correct: record changes can trigger notifications."],
["Personalise list columns on the manager's device.","Incorrect: presentation has no notification trigger."],
["Set a reference qualifier on Caller.","Incorrect: this filters reference selections."],
["Create an unrelated Guided VTB lane.","Incorrect: board lanes do not create that notification automatically."]
],0,"Table changes and configured conditions can trigger an email notification.","low","csa"]
]);
/* Original CSA practice: self-service, Knowledge, Catalog, Workflow Studio, Virtual Agent. */
addCsaQuestions([
["4.1","An employee needs a searchable troubleshooting explanation. What ServiceNow record should the knowledge team publish?",[
["Knowledge article in an appropriate knowledge base.","Correct: an article is individual published content."],
["An ACL record with the troubleshooting steps.","Incorrect: ACLs govern access, not knowledge content."],
["An Import Set record.","Incorrect: Import Sets stage imported data."],
["A new sys_id on the Incident table.","Incorrect: an identifier is not user-facing documentation."]
],0,"Knowledge bases organise articles, and user criteria control their eligibility.","low","knowledge"],
["4.1","A knowledge base uses approval-based publication. Which statement is accurate?",[
["Articles may require an approval or review step before publishing.","Correct: approval publication can gate article availability."],
["Approval Publish is always followed by Instant Publish.","Incorrect: these are alternative workflows."],
["Every published article must become an Incident.","Incorrect: article and task types differ."],
["Publication removes all read restrictions.","Incorrect: access criteria still apply."]
],0,"Knowledge publication lifecycle depends on the base's configured workflow.","medium","knowledge"],
["4.1","A base allows a group to read articles, but an article has an applicable Cannot Read criterion for that group. What is the expected result?",[
["The article can be denied to matching readers.","Correct: Cannot Read can restrict article access."],
["Can Read always overrides Cannot Read.","Incorrect: negative criteria can prevail."],
["A Record Producer is automatically launched.","Incorrect: no catalog action is implied."],
["All knowledge bases are deleted.","Incorrect: user criteria do not delete bases."]
],0,"Eligibility is the combined effect of applicable base/article criteria and other platform rules.","high","knowledge"],
["4.1","Which TWO eligibility questions should an administrator distinguish for Knowledge Management? (Select TWO.)",[
["Who is permitted to read the articles?","Correct: Can Read/Cannot Read criteria govern consumption."],
["Who is permitted to contribute or maintain articles?","Correct: contribution is separately controlled."],
["How many network subnets the user's AWS account has.","Incorrect: irrelevant to knowledge eligibility."],
["Which CI matching key applies to every Incident.","Incorrect: CI matching is separate."],
["Whether the UI contains the user's Favorites.","Incorrect: navigation bookmarks are not knowledge privileges."]
],[0,1],"Reading and contributing are different permissions that should be reviewed separately.","medium","knowledge"],
["4.1","A draft knowledge article does not appear for normal employees. What should be verified first?",[
["Its lifecycle/publication state and relevant Can Read eligibility.","Correct: draft content and access criteria affect visibility."],
["Whether all employees can edit ACLs.","Incorrect: granting elevated privileges is not the solution."],
["Whether the field Number was coalesced.","Incorrect: import coalesce does not govern knowledge publication."],
["Whether a Visual Task Board is Freeform.","Incorrect: board type is unrelated."]
],0,"An article must be in an eligible publication state and readable by the user.","medium","knowledge"],
["4.2","An employee orders a laptop through the Service Catalog. Which record generally represents the individual ordered laptop item?",[
["Requested Item (RITM / sc_req_item).","Correct: RITM captures the individual requested item."],
["System Update Set.","Incorrect: it is a configuration container."],
["Knowledge article.","Incorrect: knowledge is content, not a catalog request."],
["Business Rule.","Incorrect: a Business Rule is automation metadata."]
],0,"A parent REQ can contain one or more RITMs; fulfillment may have associated SCTASKs.","low","csa"],
["4.2","A help desk wants a simple self-service form that creates an Incident directly without placing a normal catalog fulfillment order. What should it use?",[
["Record Producer targeting Incident.","Correct: produces target-table records."],
["Standard Catalog Item that is assumed to create Incident rather than RITM.","Incorrect: ordinary catalog items use request fulfilment semantics."],
["An Order Guide with no items.","Incorrect: Order Guides coordinate requested catalog items."],
["Database View.","Incorrect: joined reporting views are not record creation forms."]
],0,"A Record Producer is an accessible form for creating target-table records.","medium","csa"],
["4.2","A family of employees must request a laptop, peripherals and onboarding access through one guided interaction. What fits best?",[
["Order Guide that selects related catalog items.","Correct: it coordinates multiple catalog items."],
["A single Incident assignment group.","Incorrect: Incident assignment is not a guided multi-item request."],
["A Dictionary Override.","Incorrect: a field override does not build an order."],
["An ACL script listing equipment.","Incorrect: this controls access rather than request composition."]
],0,"Order Guides gather information and select multiple catalog items, possibly sharing common variables.","medium","csa"],
["4.2","Which TWO statements about catalog requests are true? (Select TWO.)",[
["One REQ can contain multiple RITMs.","Correct: request is the parent container."],
["A RITM can have associated Catalog Tasks for fulfillment.","Correct: task records represent fulfillment work."],
["Every SCTASK is a separate request initiated directly by a user.","Incorrect: SCTASK is fulfillment work."],
["A Record Producer always creates a RITM.","Incorrect: it creates a target-table record."],
["A Knowledge article is another name for a RITM.","Incorrect: different data objects."]
],[0,1],"The hierarchy is REQ → RITM → optional SCTASKs according to configured fulfilment.","medium","csa"],
["4.2","The same five questions are needed on several catalog items. What promotes reuse?",[
["A variable set shared by the items.","Correct: reusable variable sets avoid duplication."],
["Five additional database instances.","Incorrect: no new environment is required."],
["A Deny-Unless ACL with five conditions.","Incorrect: this is a security mechanism."],
["A new sys_id per choice.","Incorrect: record identifiers are unrelated to variable reuse."]
],0,"A Variable Set groups questions for reuse across catalog items.","low","csa"],
["4.2","Employees must submit several rows of expense items, each with amount and category, in one catalog form. Which construct fits?",[
["Multi-Row Variable Set.","Correct: MRVS collects repeated structured rows."],
["Single checkbox variable.","Incorrect: one boolean cannot represent many rows."],
["System Update Set.","Incorrect: used to migrate configuration metadata."],
["Display Business Rule.","Incorrect: server display logic does not itself collect repeated catalog input."]
],0,"MRVS is designed for tabular repeated responses within a catalog request.","medium","csa"],
["4.2","An administrator hides a catalog item from an unauthorised population using applicable user criteria. What must the administrator remember?",[
["Availability criteria are distinct from generic table/field ACLs.","Correct: both may affect access in different contexts."],
["Catalog user criteria automatically disable every ACL.","Incorrect: they are not a platform-wide replacement."],
["All unavailable items are automatically deleted.","Incorrect: eligibility affects visibility, not deletion."],
["Changing a catalog item label always alters its Number sys_id.","Incorrect: record identity is independent of label."]
],0,"Catalog eligibility controls discoverability/requestability and should be complemented by appropriate platform authorisation.","medium","csa"],
["4.3","A record update should automatically start a process that checks conditions and creates a related task. What is the appropriate high-level tool?",[
["A record-triggered Flow in Workflow Studio.","Correct: record triggers can initiate automation."],
["A user's Favorite shortcut.","Incorrect: shortcuts do not run processes."],
["A list column sort.","Incorrect: sorting has no workflow trigger."],
["A Database View join.","Incorrect: read-only views are not orchestration."]
],0,"A Flow defines trigger and actions such as record creation and updates.","low","workflow"],
["4.3","A development team needs reusable automation that multiple flows can invoke with different inputs. Which construct fits?",[
["Subflow.","Correct: reusable sequence with explicit inputs/outputs."],
["Standalone form annotation.","Incorrect: visual guidance is not a callable workflow."],
["Guided Task Board lane.","Incorrect: lane membership is not general reusable workflow logic."],
["Table field label.","Incorrect: metadata labels are not reusable automation."]
],0,"A Subflow encapsulates reusable logic that callers can invoke rather than defining an independent trigger.","medium","workflow"],
["4.3","Which TWO statements about Workflow Studio are correct? (Select TWO.)",[
["Data pills map trigger/action outputs to later step inputs.","Correct: data pills pass data between flow components."],
["Actions represent reusable operations.","Correct: actions are units of automated work."],
["Every subflow requires its own independent scheduled trigger.","Incorrect: a subflow can be called by another flow."],
["A trigger is only a visual label for a dashboard.","Incorrect: triggers govern execution initiation."],
["A Flow must run entirely inside a browser form.","Incorrect: flow processing is server automation."]
],[0,1],"Use a trigger to initiate, actions to perform work, and data pills to pass information.","medium","workflow"],
["4.3","A Service Catalog item is fulfilled through automation. Which is the safest design choice?",[
["Use the catalog-specific trigger and data mappings recommended for the scenario.","Correct: catalog item lifecycle matters."],
["Assume every generic record trigger is always equivalent to a catalog trigger.","Incorrect: request processing semantics can differ."],
["Write the fulfillment into a Favorites shortcut.","Incorrect: navigation does not execute fulfillment."],
["Disable all request approval records.","Incorrect: approvals may be required by policy."]
],0,"Select flow trigger semantics that align with the request and its lifecycle.","high","workflow"],
["4.3","An approval action has failed in a flow. What should be examined to diagnose the issue?",[
["Flow execution details and inputs/outputs for relevant steps.","Correct: execution logs show actions, errors and context."],
["Only the employee's display language.","Incorrect: insufficient to diagnose all flow execution issues."],
["The team's Visual Task Board lane colours.","Incorrect: presentation likely unrelated."],
["The number of Favorites saved by the requester.","Incorrect: unrelated to automation state."]
],0,"Inspect actual execution details and action configurations to troubleshoot.","medium","workflow"],
["4.4","An employee chats with Virtual Agent to request access. Which construct defines the guided conversation?",[
["A Virtual Agent topic.","Correct: topics orchestrate conversational interactions."],
["A database view join.","Incorrect: views do not provide conversation paths."],
["A catalog variable by itself.","Incorrect: a variable can be an input but is not a full dialog."],
["A Security Center hardening score.","Incorrect: security posture is unrelated."]
],0,"Virtual Agent topics gather input, answer questions and can invoke actions or workflows.","low","csa"],
["4.4","Which TWO Virtual Agent capabilities are relevant to self-service? (Select TWO.)",[
["Guide users through a topic and collect answers.","Correct: conversational flow is core."],
["Escalate to a human when configured.","Correct: handoff is supported."],
["Grant security_admin to all chat participants.","Incorrect: Virtual Agent should not broaden privileges."],
["Replace all ServiceNow database tables with chat transcripts.","Incorrect: Virtual Agent uses platform data and workflows."],
["Require a manual Update Set commit for every conversation.","Incorrect: conversations do not migrate metadata."]
],[0,1],"Virtual Agent supports guided topics and appropriate escalation while observing access controls.","medium","csa"],
["4.4","A Virtual Agent topic can be discovered by keyword or LLM-based selection, depending on the installed release and configuration. What should an administrator do before publishing?",[
["Test discovery, eligibility and conversation flows with representative users.","Correct: selection and permissions need validation."],
["Assume every release has identical designer UI labels.","Incorrect: authoring experience can evolve."],
["Remove all access restrictions for easier tests.","Incorrect: this creates a security risk."],
["Convert all topics into UI Policies.","Incorrect: UI Policies control form fields, not conversations."]
],0,"Test topic authoring and routing in the particular instance and release.","medium","csa"]
]);
/* Original CSA practice: schema, access control, imports, CMDB, Security Center and responsibility. */
addCsaQuestions([
["5.1","A user sees Incident INC0012345. Which identifier is intended as the stable internal record identity?",[
["The record's sys_id.","Correct: sys_id is the internally generated record identifier."],
["The visible Incident number only.","Incorrect: the human-readable Number is separate."],
["The table's field label.","Incorrect: a field label is metadata."],
["The caller's Favorites entry.","Incorrect: Favorites is a shortcut."]
],0,"ServiceNow sys_id is the internal identifier distinct from human-readable record numbers.","low","dictionary"],
["5.1","An Incident's Caller field displays a person's name. What does the reference field normally store?",[
["A reference to the sys_user record via its identifier.","Correct: reference fields point to related records."],
["The Incident's full screenshot.","Incorrect: a reference field is not an image."],
["All fields of every user copied into the Incident.","Incorrect: a reference does not require duplication of the user record."],
["A copy of the entire User table.","Incorrect: the relationship targets one record."]
],0,"References store record relationships; displayed labels can differ from stored internal IDs.","low","dictionary"],
["5.1","Which TWO statements about table inheritance are correct? (Select TWO.)",[
["A child can inherit fields from its parent table.","Correct: extension reuses parent field definitions."],
["A child table may introduce additional fields.","Correct: child-specific columns can be added."],
["Every inherited field is a duplicate independent record per child.","Incorrect: inherited schema is not independent copied records."],
["A child cannot have a dictionary override.","Incorrect: overrides can specialise inherited field properties."],
["The Incident table is unrelated to Task.","Incorrect: Incident is task-derived."]
],[0,1],"Table extension supports inherited and child-specific schema without duplicating Task itself.","medium","dictionary"],
["5.1","A field inherited from Task needs a different supported default only on Incident. What should an administrator examine?",[
["Dictionary override for the Incident child.","Correct: overrides specialise inherited field properties."],
["Change the global Task definition for all children without reviewing impact.","Incorrect: that may affect unrelated child tables."],
["Make a Favorite of the field.","Incorrect: Favorites are navigation shortcuts."],
["Delete every record on the Incident table.","Incorrect: no data deletion required."]
],0,"A child-specific dictionary override avoids changing shared parent behaviour.","high","dictionary"],
["5.1","An Incident form should display the Caller's Company's Name in a filter. Which mechanism supports traversing the references?",[
["Dot-walking through Caller to the related Company field.","Correct: dot-walking follows references to related fields."],
["A user preference that renames sys_id.","Incorrect: preferences cannot express related-field queries."],
["An Update Set preview.","Incorrect: preview checks metadata migration."],
["A new catalog item.","Incorrect: not a filter mechanism."]
],0,"Dot-walking traverses references to fields on related records.","medium","dictionary"],
["5.1","A reporting requirement needs a read-only join of records from multiple tables. Which ServiceNow feature is appropriate?",[
["Database view.","Correct: views provide joined read-only data for reporting."],
["An Incident form template.","Incorrect: templates prepopulate fields."],
["An order guide.","Incorrect: order guides group requests."],
["A Deny-Unless ACL.","Incorrect: security rules do not create joined reports."]
],0,"A database view joins underlying data without creating an editable duplicate table.","medium","dictionary"],
["5.1","Which table stores field definitions and their characteristics such as data type and reference information?",[
["sys_dictionary.","Correct: it stores dictionary entries for table fields."],
["sys_user.","Incorrect: this holds user records."],
["sc_request.","Incorrect: this holds service requests."],
["cmdb_rel_ci.","Incorrect: this holds CI relationships."]
],0,"sys_dictionary describes fields, whereas sys_db_object describes tables and sys_documentation stores labels.","low","dictionary"],
["5.1","Which TWO statements about reference qualifiers are accurate? (Select TWO.)",[
["They restrict the selectable records in a reference field.","Correct: qualifiers filter candidates."],
["They do not independently enforce secure data access.","Correct: ACLs must still protect records/fields."],
["They grant security_admin privileges.","Incorrect: no security-role elevation."],
["They create new child tables automatically.","Incorrect: qualifiers do not modify schema inheritance."],
["They are the same as an Import Set coalesce key.","Incorrect: coalesce is target matching for imports."]
],[0,1],"Use qualifiers to improve selection and ACLs to authorise actual reads and writes.","medium","acl"],
["5.2","A user authenticates successfully but cannot read a field. Which statement best explains this?",[
["Authentication and authorisation are separate; a field ACL may deny access.","Correct: identity verification does not imply all permissions."],
["Successful login grants read/write on every table.","Incorrect: access is still checked."],
["Fields are never protected by ACLs.","Incorrect: field-level ACLs are supported."],
["The user must delete browser History.","Incorrect: History is unrelated to authorisation."]
],0,"A valid identity can still be denied table- or field-level operations by access controls.","low","acl"],
["5.2","An ACL lists roles and also has a script condition. How are its applicable requirements evaluated?",[
["Required role eligibility and applicable condition/script checks must all pass for that ACL.","Correct: ACL checks combine conditions rather than treating each as a sufficient grant."],
["A successful role match always bypasses the script.","Incorrect: other checks may still fail."],
["The script is evaluated only when a user is unauthenticated.","Incorrect: it is an ACL condition."],
["Any unrelated UI Policy overrides the ACL.","Incorrect: client presentation does not override server authorisation."]
],0,"Within an applicable ACL, role, data-condition and script tests combine conjunctively.","medium","acl"],
["5.2","A matching Deny-Unless ACL fails, but another matching Allow-If ACL would pass. What happens?",[
["Access is denied because the Deny-Unless restriction fails.","Correct: Deny-Unless is evaluated first."],
["Access is granted because Allow-If always overrides denial.","Incorrect: a failing Deny-Unless cannot be bypassed by Allow-If."],
["Only the user's Favorites are deleted.","Incorrect: ACLs affect resource access."],
["The field becomes mandatory instead of denied.","Incorrect: mandatory is not this ACL effect."]
],0,"Deny-Unless explicit restrictions are evaluated before Allow-If permission logic.","high","deny"],
["5.2","A read ACL permits access to an Incident record but a field-specific ACL denies salary-like restricted information. What should the user see?",[
["The record can be readable while the restricted field remains inaccessible.","Correct: field requirements apply in addition to table requirements."],
["Every field is exposed once table read succeeds.","Incorrect: field ACLs still apply."],
["Every Incident is deleted.","Incorrect: ACL denial does not delete records."],
["A Service Catalog RITM is automatically created.","Incorrect: unrelated action."]
],0,"Field read authorisation can be stricter than the table record's authorisation.","medium","acl"],
["5.2","Which TWO mechanisms can grant a user an effective role? (Select TWO.)",[
["Direct assignment of the role to the user.","Correct: direct roles contribute to effective permissions."],
["Membership in a group that carries the role.","Correct: group roles are inherited."],
["Saving the role name in Favorites.","Incorrect: shortcuts do not assign permissions."],
["Writing a role name into an Incident short description.","Incorrect: plain text does not assign roles."],
["Sorting a list by Role.","Incorrect: presentation is not authorisation."]
],[0,1],"Roles can be assigned directly or inherited through groups and related role structures.","low","acl"],
["5.2","An administrator needs to create or modify a sensitive Access Control record. What additional privilege may need elevation?",[
["security_admin.","Correct: modifying ACL configuration normally requires security administration privileges."],
["A knowledge article's Can Read criterion.","Incorrect: knowledge eligibility is unrelated to creating ACLs."],
["The state of a Catalog Task.","Incorrect: fulfillment state is unrelated."],
["A user's History setting.","Incorrect: navigation history is not a privilege."]
],0,"The security_admin role typically requires explicit elevation for sensitive security configuration.","medium","acl"],
["5.2","A developer hides an SSN field with a UI Policy and claims it is protected from REST API access. What is wrong?",[
["UI hiding is not server-side security; configure proper ACL restrictions.","Correct: APIs may bypass form-only presentation."],
["UI Policies always encrypt every hidden field.","Incorrect: not their purpose."],
["REST only queries Favorites.","Incorrect: REST APIs operate on platform resources."],
["The field is inaccessible because the form is not open.","Incorrect: API access is independent of the form."]
],0,"ACLs enforce permissions across authorised access paths; visual hiding does not.","medium","acl"],
["5.2","A scoped application has permission to call an API from another scope. Does that automatically allow all end users to read the underlying records?",[
["No. Cross-scope application access and end-user ACL authorisation are different checks.","Correct: both resource scope and user permissions can matter."],
["Yes. Application scope overrides user access policies.","Incorrect: application privileges do not blanket-grant user permissions."],
["Yes, as long as a module exists.","Incorrect: navigation is not record authorisation."],
["No, because scoped applications can never access data.","Incorrect: access is possible when correctly configured."]
],0,"Application-level access boundaries and user role/ACL checks address different security relationships.","high","acl"],
["5.2","Which TWO approaches support least privilege for an operational support group? (Select TWO.)",[
["Assign only required roles via an appropriate group.","Correct: group-based assignment can be managed centrally."],
["Test restricted table and field access as an appropriately limited user.","Correct: validates effective authorisation."],
["Grant admin and security_admin permanently to everyone.","Incorrect: that is excessive privilege."],
["Disable all Deny-Unless rules to avoid access tickets.","Incorrect: weakens security."],
["Treat navigation filters as a sufficient security boundary.","Incorrect: filters do not enforce access."]
],[0,1],"Use minimum necessary roles and test ACL effects in the effective user context.","medium","acl"],
["5.3","An administrator receives a CSV of department assignments and must update existing users without duplicating their records. Which path is appropriate?",[
["Import Set staging with a Transform Map and a reliable coalesce key.","Correct: transformations can update matched users."],
["An Update Set containing all users as metadata.","Incorrect: update sets are not ordinary user business-data loads."],
["A Visual Task Board.","Incorrect: boards organise tasks."],
["A list Personalize Columns dialog.","Incorrect: changing column layout does not update data."]
],0,"Source → staging table → transform → target, coalescing records on stable identity fields.","medium","import"],
["5.3","If a Transform Map finds an existing target record matching its coalesce values, what is the normal action?",[
["Update the existing record.","Correct: matching coalesce performs an update."],
["Delete every record in the target table.","Incorrect: matching does not imply mass deletion."],
["Create another ServiceNow instance.","Incorrect: import transforms do not provision instances."],
["Discard the target record and restart the app.","Incorrect: not normal coalesce behaviour."]
],0,"Coalesce distinguishes matched updates from unmatched inserts.","low","import"],
["5.3","Which TWO risks arise from choosing an unreliable coalesce key? (Select TWO.)",[
["The transform may update the wrong existing record.","Correct: non-unique matches are ambiguous."],
["The transform may create duplicate records when values do not match consistently.","Correct: changing identifiers can cause inserts."],
["Every UI Policy automatically becomes disabled.","Incorrect: key selection does not disable policies."],
["All schema relationships become read-only views.","Incorrect: unrelated."],
["The service catalog becomes unavailable.","Incorrect: not a direct coalesce consequence."]
],[0,1],"Coalesce must match target records consistently and uniquely for correct updates.","medium","import"],
["5.3","What is the purpose of an Import Set staging table?",[
["Hold incoming data before applying a Transform Map to a target table.","Correct: staging separates source loading from target writes."],
["Control who may see Favorites.","Incorrect: not an access-control mechanism."],
["Persist the selected visual theme.","Incorrect: theme belongs to preferences."],
["Store published Knowledge articles.","Incorrect: Knowledge has its own tables."]
],0,"Staging provides an intermediate place to inspect and transform incoming data.","low","import"],
["5.3","An administrator wants to send custom configuration from development to test. Why is an Import Set usually not the primary tool?",[
["Update Sets are designed for supported configuration metadata migration.","Correct: use the mechanism suited to configuration changes."],
["Import Sets cannot read CSV files.","Incorrect: CSV is a common import data source."],
["Update Sets are always used for business data rows.","Incorrect: they primarily capture metadata."],
["Configuration cannot move between instances.","Incorrect: metadata migration is a standard process."]
],0,"Update Sets and Import Sets address different migration types.","medium","updates"],
["5.3","An import unexpectedly skips several rows. Which TWO investigation areas are most relevant? (Select TWO.)",[
["Transform history/log messages and field mappings.","Correct: examine actual transform execution."],
["Source record values and mandatory/data policy constraints.","Correct: invalid source data or enforcement may block transformations."],
["Only the user's Favorites list.","Incorrect: Favorites does not cause transform errors."],
["The Visual Task Board's lane colours.","Incorrect: unrelated to staging or transformation."],
["The default browser's font style.","Incorrect: presentation does not explain transformed row skips."]
],[0,1],"Investigate both source content and the transform's mapping/validation/log evidence.","high","import"],
["5.4","A server record represents infrastructure needed to provide a service. What is it in the CMDB?",[
["A Configuration Item (CI).","Correct: a CI captures managed configuration data."],
["A user preference.","Incorrect: preference controls UI behaviour."],
["A Knowledge article.","Incorrect: knowledge stores documentation."],
["A data pill.","Incorrect: a data pill is a flow data value."]
],0,"CMDB models CIs and their relationships to operational services.","low","cmdb"],
["5.4","Which TWO concepts belong to CMDB management? (Select TWO.)",[
["CI classes and attributes.","Correct: CI types are structured in class hierarchy."],
["Relationships between dependent CIs.","Correct: relationships support impact analysis."],
["The user's theme preference.","Incorrect: unrelated to configuration management."],
["Every user's browser History.","Incorrect: navigation tracking is separate."],
["Only exam question scores.","Incorrect: unrelated to service data."]
],[0,1],"CI attributes and relationships support service topology and impact understanding.","low","cmdb"],
["5.4","What is the key distinction between IRE identification and reconciliation?",[
["Identification finds matching CIs; reconciliation governs which sources can update attributes.","Correct: matching and authority are different decisions."],
["Identification sets a user's theme; reconciliation saves Favorites.","Incorrect: UI preferences are unrelated."],
["Identification denies ACLs; reconciliation publishes Knowledge.","Incorrect: different platform capabilities."],
["Both always delete all duplicate CIs automatically.","Incorrect: IRE does not mean indiscriminate deletion."]
],0,"IRE handles both entity matching and data-source authority for CMDB writes.","high","cmdb"],
["5.4","A company models the difference between a portfolio business application and its live deployed technical instance. Which framework provides common service-data definitions?",[
["Common Service Data Model (CSDM).","Correct: CSDM standardises application/service concepts."],
["System Update Sets.","Incorrect: these move metadata."],
["Favorites.","Incorrect: navigation shortcuts do not define service taxonomy."],
["A client-side UI Policy.","Incorrect: this controls form behaviour."]
],0,"CSDM offers shared definitions across application portfolios, services and underlying configuration.","medium","cmdb"],
["5.4","An administrator says every physical asset must always be the same record as a CMDB CI. Which response is best?",[
["Assets and CIs serve different management purposes and need not be identical.","Correct: lifecycle/financial and operational configuration are distinct."],
["They are synonyms in every ServiceNow app.","Incorrect: the models differ even when linked."],
["The CMDB contains only financial depreciation data.","Incorrect: CMDB models configuration dependencies."],
["CI relationships are the same as user group membership.","Incorrect: unrelated relationship types."]
],0,"Financial Asset Management and configuration management overlap but are not interchangeable.","medium","cmdb"],
["5.5","A Security Center dashboard shows a low hardening compliance score. What is the most defensible interpretation?",[
["Some recommended security settings require investigation and potentially remediation.","Correct: compliance score identifies hardening posture gaps."],
["The instance has definitively suffered a data breach.","Incorrect: score is not incident evidence."],
["No user can authenticate.","Incorrect: not implied by compliance score."],
["The Service Catalog must be deleted.","Incorrect: not a general remediation."]
],0,"A posture score is evidence for review, not proof of compromise or comprehensive security.","medium","sec"],
["5.5","Which TWO actions are good practice after a security scanner identifies a hardening finding? (Select TWO.)",[
["Assess the recommendation's impact on configured applications.","Correct: changes may affect functionality."],
["Test the remediation in non-production before applying in production.","Correct: validate compatibility."],
["Apply every control blindly, regardless of dependencies.","Incorrect: may break business functionality."],
["Ignore all security findings because the platform is SaaS.","Incorrect: customers retain security responsibilities."],
["Grant admin to all users to avoid compatibility issues.","Incorrect: counter to least privilege."]
],[0,1],"Hardening recommendations should be validated and remediated with change controls.","medium","sec"],
["5.5","Which concept most directly describes the purpose of Security Center in CSA?",[
["Review platform security posture, hardening and customer actions.","Correct: it centralises posture and findings."],
["Create all Service Catalog orders.","Incorrect: this belongs to self-service."],
["Edit browser Favorites.","Incorrect: unrelated navigation."],
["Replace every CMDB relationship.","Incorrect: configuration management is separate."]
],0,"Security Center focuses on the instance's configuration security posture.","low","sec"],
["5.6","A customer assumes ServiceNow's SaaS hosting means the customer no longer needs to manage access to its business records. What is correct?",[
["The customer remains responsible for appropriate authorisation and data governance.","Correct: shared responsibility preserves customer obligations."],
["All ACLs become the vendor's exclusive concern.","Incorrect: customer configures instance access."],
["ServiceNow automatically grants every user admin.","Incorrect: would violate security principles."],
["Every instance is free of compliance duties.","Incorrect: regulatory compliance is shared/contextual."]
],0,"Managed hosting does not eliminate customer duties for users, roles, data classification and retention.","medium","sec"],
["5.6","Which TWO activities are generally part of customer responsibilities in the SaaS shared-responsibility model? (Select TWO.)",[
["Configure least-privilege user access to customer business data.","Correct: customer sets instance authorisation."],
["Classify business information and define suitable retention requirements.","Correct: customer governance duties."],
["Physically replace disks in the provider data centre.","Incorrect: managed provider infrastructure responsibility."],
["Maintain all provider hypervisor patches directly.","Incorrect: provider operates infrastructure."],
["Control ServiceNow's underlying datacentre staffing.","Incorrect: not customer instance administration."]
],[0,1],"Customer security governance complements provider-operated infrastructure and platform services.","medium","sec"],
["5.6","A company needs to define disaster recovery plans for its critical ServiceNow-dependent business processes. Which interpretation of shared responsibility is right?",[
["Provider recovery services exist, while customers still plan and validate their organisational continuity requirements.","Correct: business continuity involves customer preparation as well."],
["Because SaaS is managed, no business continuity planning is needed.","Incorrect: organisational dependencies remain."],
["Customers must directly repair provider servers after every incident.","Incorrect: managed infrastructure is provider-operated."],
["User preferences automatically perform all disaster recovery testing.","Incorrect: preferences do not implement DR."]
],0,"ServiceNow's managed backup/recovery responsibilities do not replace customer organisational continuity planning.","medium","sec"]
]);
/* Original CSA practice: UI Policies, Business Rules, Update Sets and scripting. */
addCsaQuestions([
["6.1","A form field must become mandatory only when Incident State is Resolved, without writing JavaScript. Which is the best fit?",[
["UI Policy with a mandatory UI Policy Action.","Correct: declarative conditions can set field mandatory."],
["An Import Set Coalesce key.","Incorrect: matching imported records is unrelated."],
["A Visual Task Board lane.","Incorrect: board presentation cannot enforce form field state."],
["An Update Set containing data rows.","Incorrect: update sets capture configuration, not field interactions."]
],0,"UI Policies declaratively control mandatory, visible and read-only behaviour on forms.","low","csa"],
["6.1","A UI Policy sets a field read-only when State is Closed. The state changes to Open, and the field should become editable again. Which setting directly supports reversal?",[
["Reverse if false.","Correct: actions can be reversed when the policy condition fails."],
["Coalesce.","Incorrect: this belongs to data transforms."],
["Ignore Update Set.","Incorrect: this concerns deployment."],
["Deny-Unless.","Incorrect: this is an ACL decision type."]
],0,"Reverse if false helps undo field behaviour when conditions are no longer satisfied.","medium","csa"],
["6.1","A field must be mandatory even when a record is inserted through an API. Why might a UI Policy alone be insufficient?",[
["UI Policies primarily control client-side form behaviour; server-side validation/Data Policies may be required.","Correct: API and import paths can bypass form UI logic."],
["UI Policies always enforce REST and Import Set validation automatically.","Incorrect: client presentation is not general server enforcement."],
["API calls cannot write ServiceNow records.","Incorrect: supported APIs can create and update records."],
["The form must be hidden with a reference qualifier.","Incorrect: qualifiers affect reference choices."]
],0,"Choose server-side data enforcement when the constraint must hold across all write paths.","high","csa"],
["6.1","Which TWO behaviours are commonly controlled by UI Policy Actions? (Select TWO.)",[
["Visible/hidden.","Correct: UI Policy Actions can control visibility."],
["Mandatory or read-only status.","Correct: these are common UI Policy Actions."],
["Permanent encryption key rotation.","Incorrect: not a UI Policy Action."],
["Installed plugin dependencies.","Incorrect: not an individual form field behaviour."],
["Backups of the provider infrastructure.","Incorrect: not client form state."]
],[0,1],"UI Policies change client form presentation/validation such as visibility, mandatory and read-only.","low","csa"],
["6.1","What does the On load flag affect on a UI Policy?",[
["Whether its condition/actions are evaluated when the form initially loads.","Correct: it enables initial-load evaluation."],
["Whether all records are coalesced before import.","Incorrect: unrelated import matching."],
["Whether an Update Set is committed.","Incorrect: deployment is separate."],
["Whether a CI is a business application.","Incorrect: unrelated classification."]
],0,"On load helps apply the intended UI state as the user first sees the form.","medium","csa"],
["6.2","A server rule should set a default field value as the record is being saved. Which Business Rule timing is typically best?",[
["Before.","Correct: changing current before database write avoids another update."],
["Display.","Incorrect: display rules run when a form is displayed."],
["Async, to guarantee immediate atomic modification.","Incorrect: background work is not synchronous."],
["Client onLoad.","Incorrect: this is not a server Business Rule."]
],0,"Before rules modify current values in the original record operation.","medium","rule"],
["6.2","A Business Rule creates a related task after an Incident has been inserted. Which timing is generally suitable?",[
["After.","Correct: a post-operation rule can use the saved record."],
["Display only.","Incorrect: display runs on form view."],
["An onCellEdit client script only.","Incorrect: list editing is not a reliable all-channel server hook."],
["A system preference.","Incorrect: preferences do not run business logic."]
],0,"After Business Rules are used for synchronous work that depends on an already-performed operation.","medium","rule"],
["6.2","An expensive non-blocking integration update can run after a record operation. Which Business Rule timing is a candidate?",[
["Async.","Correct: asynchronous processing avoids blocking the user transaction."],
["Display.","Incorrect: display triggers on form rendering."],
["Before, and always wait for an external system.","Incorrect: blocking synchronous operations can be inappropriate."],
["OnLoad.","Incorrect: this is a Client Script type."]
],0,"Async Business Rules run later in background and do not guarantee synchronous ordering.","medium","rule"],
["6.2","A client script requires a server-calculated value immediately when a form loads. What may populate that data during display?",[
["Display Business Rule using g_scratchpad.","Correct: server data can be prepared for client scripts at display."],
["Coalesce on the sys_id field.","Incorrect: import matching is unrelated."],
["An Order Guide.","Incorrect: catalog bundling is unrelated."],
["A Guided VTB board.","Incorrect: board lanes do not prepare scratchpad values."]
],0,"Display Business Rules can populate g_scratchpad for client-side consumers.","high","rule"],
["6.2","Why should a developer avoid calling current.update() unnecessarily within a Business Rule?",[
["It can cause recursive rule execution or extra updates.","Correct: re-entrant record updates create loops and duplicate side effects."],
["It deletes all user accounts automatically.","Incorrect: not the general effect."],
["It converts a rule into a UI Policy.","Incorrect: script class remains a Business Rule."],
["It always disables every notification.","Incorrect: recursion may create extra notifications instead."]
],0,"Before rules can modify current without an additional current.update(); unnecessary updates risk recursion.","medium","rule"],
["6.2","Which TWO characteristics of an Async Business Rule distinguish it from a synchronous After rule? (Select TWO.)",[
["Its work is processed in the background.","Correct: async is not a blocking transaction step."],
["Immediate ordering and access to previous cannot be assumed in the same way.","Correct: previous is not available as in synchronous rules and execution timing differs."],
["It always executes before a Before Business Rule.","Incorrect: it runs asynchronously after the triggering operation."],
["It is a client-side JavaScript form event.","Incorrect: Business Rules run on the server."],
["It only modifies Favorites.","Incorrect: it can perform platform server actions."]
],[0,1],"Async scheduling changes timing guarantees and the available previous record context.","high","rule"],
["6.3","A developer has finished a Business Rule change and needs to deploy it to test. What is the expected Update Set sequence?",[
["Complete at source, retrieve at target, preview, resolve problems, commit.","Correct: standard controlled metadata migration workflow."],
["Commit in production first, then inspect the source.","Incorrect: reverses validation order."],
["Import all Incident records through an Update Set.","Incorrect: Update Sets are not bulk business-data loaders."],
["Change all users to admin before deployment.","Incorrect: unnecessary and insecure."]
],0,"Update Sets move captured configuration metadata with explicit preview and commit.","low","updates"],
["6.3","Which TWO changes are typical candidates for capture in an Update Set? (Select TWO.)",[
["A configured Business Rule.","Correct: supported script metadata commonly captured."],
["A configured UI Policy.","Correct: policy metadata is supported configuration."],
["Every live Incident record added during the week.","Incorrect: ordinary transactional business data not a standard Update Set capture."],
["The complete customer CMDB dataset.","Incorrect: bulk CI data requires other migration mechanisms."],
["All messages in the user's personal email account.","Incorrect: unrelated to application metadata."]
],[0,1],"Update Sets normally capture supported configuration, not operational data.","medium","updates"],
["6.3","The target instance reports preview problems for a retrieved Update Set. What should happen before committing?",[
["Inspect and resolve conflicts or errors using the preview results.","Correct: preview is designed to identify target issues."],
["Commit regardless of warnings to save time.","Incorrect: can overwrite incompatible configuration."],
["Delete the entire target database.","Incorrect: destructive and unrelated."],
["Use a Favorites shortcut instead of the Update Set.","Incorrect: bookmarks do not deploy metadata."]
],0,"Preview problems are decision points that must be investigated before applying configuration.","medium","updates"],
["6.3","An administrator wants to move 10,000 new customer records to production. Why is a standard Update Set not the best mechanism?",[
["It is mainly intended for supported configuration metadata, not a bulk business-data transfer.","Correct: use a data import/integration process."],
["Update Sets cannot contain any Business Rules.","Incorrect: supported Business Rules can be captured."],
["Every record is necessarily a new application module.","Incorrect: customer data rows are not navigation entries."],
["Only a Form Template can move data between instances.","Incorrect: templates prepopulate fields, not bulk transport."]
],0,"Use Import Sets/appropriate integration for operational records and Update Sets for supported application metadata.","medium","updates"],
["6.3","A team edits configuration while the Default Update Set is active. What is the better deployment habit?",[
["Create and select a named feature Update Set for logically grouped changes.","Correct: dedicated sets support review and migration."],
["Assume the Default Update Set is the intended portable feature package.","Incorrect: default has special system behaviour."],
["Change the Android signing key.","Incorrect: unrelated and would break mobile updates."],
["Delete all table ACLs to capture the changes.","Incorrect: security weakening is not required."]
],0,"Named Update Sets with clear scope and change intent are preferable for controlled deployments.","medium","updates"],
["6.3","Which TWO statements about Update Set dependencies are correct? (Select TWO.)",[
["Deployment order can matter when changes depend on each other.","Correct: dependent records may require ordering."],
["Not every configuration-looking or data record is automatically captured.","Correct: update synchronisation rules vary by table."],
["Committing one Update Set migrates all business data in the entire instance.","Incorrect: not standard behaviour."],
["An Update Set is automatically secure merely because its name contains 'prod'.","Incorrect: names do not guarantee validated permissions."],
["Preview cannot detect any target problems.","Incorrect: preview is designed for issue detection."]
],[0,1],"Confirm captured metadata, dependencies and target preview before committing.","high","updates"],
["6.4","A developer wants to alter form field visibility when a field value changes in the browser. What is the appropriate Client Script type?",[
["onChange.","Correct: runs when a configured field changes."],
["Before Business Rule.","Incorrect: server record operation timing is different."],
["Transform Map.","Incorrect: imported data transformation is unrelated."],
["Update Set preview.","Incorrect: preview checks deployment metadata."]
],0,"onChange Client Scripts run on relevant client-side field changes.","low","rule"],
["6.4","Which TWO pairs of ServiceNow APIs and execution contexts are correctly matched? (Select TWO.)",[
["g_form — client-side form interaction.","Correct: GlideForm provides client form APIs."],
["GlideRecord — server-side querying and record modification.","Correct: common server-side record API."],
["gs / GlideSystem — browser-only UI rendering.","Incorrect: gs is a server-side API."],
["g_scratchpad — import coalesce engine.","Incorrect: scratchpad bridges display-rule data to client scripts."],
["GlideAjax — database table definition.","Incorrect: GlideAjax makes client-to-server requests."]
],[0,1],"Execution context matters for choosing g_form, GlideRecord, gs, GlideAjax and related APIs.","medium","rule"],
["6.4","A Client Script must prevent submission when a condition fails. Which classic type fits?",[
["onSubmit.","Correct: runs during form submission."],
["onCellEdit.","Incorrect: specifically linked to list cell editing."],
["onLoad only.","Incorrect: runs at initial form load, not just submission."],
["Display Business Rule.","Incorrect: server display context differs."]
],0,"onSubmit scripts can validate user input at submission, though server validation is still needed for integrity.","medium","rule"],
["6.4","A Client Script needs to fetch data from a server Script Include after the form has loaded. Which API commonly supports this?",[
["GlideAjax.","Correct: asynchronous client-to-server calls to appropriate Script Includes."],
["A database view.","Incorrect: not the client-to-server invocation mechanism."],
["sys_id on the User record alone.","Incorrect: an identifier does not make a server call."],
["Favorites.","Incorrect: navigation shortcut list is unrelated."]
],0,"GlideAjax performs an on-demand asynchronous request to server logic.","high","rule"],
["6.4","Which TWO features are particularly suitable for reusable server-side code and system services? (Select TWO.)",[
["Script Include.","Correct: encapsulates reusable server logic."],
["GlideSystem (gs).","Correct: provides system-level server functions."],
["A form template label.","Incorrect: template values are not reusable server logic."],
["A Guided VTB lane.","Incorrect: task board configuration is not a scripting API."],
["A user's browser theme.","Incorrect: unrelated preference."]
],[0,1],"Script Includes and gs facilitate reusable server-side operations.","medium","rule"],
["6.4","A developer believes all Client Scripts guarantee consistent data across imports, APIs and background jobs. What correction is essential?",[
["Client Scripts depend on supported client UI execution; enforce data integrity on the server as needed.","Correct: direct record write paths can bypass client code."],
["Client Scripts run for every database operation regardless of interface.","Incorrect: they are client context."],
["Client Scripts are the same as ACLs.","Incorrect: client behaviour and access security differ."],
["No validation is possible outside the form.","Incorrect: Data Policies and server logic can enforce requirements."]
],0,"Client Scripts improve user interaction; critical validation belongs in server-enforced mechanisms.","high","rule"]
]);
/* CSA depth set A (November 2026): Domains 1-3. Original exam-level scenarios that cover blueprint
 * sub-topics the first 126 questions did not ask. Written from ServiceNow documentation; not exam content.
 */
addCsaQuestions([
["1.1","An administrator opens sys_ui_module.list and sees rows for every navigation module. What does this demonstrate?",[
["Navigation itself is stored as metadata records in system tables.","Correct: modules, forms, ACLs and scripts are all records in tables."],
["Modules are hard-coded in the browser and only mirrored here.","Incorrect: the modules list is the actual configuration."],
["Only custom modules are stored as records.","Incorrect: baseline modules are records too."],
["The list shows cached HTML, not configuration.","Incorrect: these are configuration records."]
],0,"On the Now Platform almost everything, including configuration, is a record in a table.","medium","dictionary"],
["1.1","A developer creates a custom table in the global scope and another inside a scoped application. Which TWO name patterns should they expect? (Select TWO.)",[
["u_ prefix for the global custom table","Correct: custom global tables and fields use u_."],
["x_<vendor>_<app>_ prefix for the scoped table","Correct: scoped tables carry the vendor and application namespace."],
["sys_ prefix for every custom table","Incorrect: sys_ is for platform system tables."],
["cmdb_ prefix whenever the table stores data","Incorrect: cmdb_ is for CMDB classes."]
],[0,1],"Prefixes tell you where a table came from: u_ for global custom, x_ for scoped applications.","medium","dictionary"],
["1.2","A company licenses generative AI features but agents cannot see them in Incident. What is the most likely reason?",[
["Now Assist features depend on release, plugins, entitlement and roles being in place.","Correct: AI capabilities are add-ons that must be activated and granted."],
["Generative AI is only available in Core UI lists.","Incorrect: it is not limited to Core UI lists."],
["AI features require deleting the legacy Incident form.","Incorrect: nothing needs deleting."],
["Every feature appears automatically to all users after licensing.","Incorrect: availability depends on activation and roles."]
],0,"Capabilities sit on the shared platform but still need activation, entitlement and roles.","medium","install"],
["1.3","A team wants a sub-production instance to contain recent production data for realistic testing. What is the standard approach?",[
["Clone production over the sub-production instance, with exclusions and preservers configured.","Correct: cloning copies the source instance to the target."],
["Commit production update sets into test.","Incorrect: update sets carry configuration, not business data."],
["Export the Incident list to Excel and email it.","Incorrect: incomplete and uncontrolled."],
["Upgrade the test instance to the next release.","Incorrect: an upgrade does not copy data."]
],0,"Clones overwrite a target sub-production instance with a copy of the source; exclusions protect sensitive data.","medium","csa"],
["1.3","After an upgrade, the upgrade history lists skipped records. What do they indicate?",[
["Baseline records you had customised, so the upgrade kept your version for you to review.","Correct: skipped records need review and possibly merging."],
["Records that failed because the instance ran out of storage.","Incorrect: skips are about customisations."],
["Business data deleted by the upgrade.","Incorrect: upgrades do not delete business data this way."],
["Plugins that were automatically uninstalled.","Incorrect: skipped records are configuration records."]
],0,"Customising baseline objects means upgrades skip them; review and reconcile each skipped record.","high","csa"],
["1.4","An administrator types incident.list into the All menu filter. What happens?",[
["The Incident list opens directly.","Correct: table.list opens that table's list."],
["A new Incident form opens.","Incorrect: that would be incident.do."],
["The Incident table is created.","Incorrect: navigation never creates tables."],
["The filter searches knowledge articles for 'incident.list'.","Incorrect: it is a navigation shortcut."]
],0,"table.list opens the list, table.do a form; .LIST and .FORM open in a new tab.","low","navigation"],
["1.4","A manager says an agent can't see a record. Which approach lets the administrator see exactly what that agent sees?",[
["Impersonate the agent from the user (avatar) menu, then end impersonation afterwards.","Correct: impersonation shows the user's exact experience."],
["Grant the agent admin temporarily.","Incorrect: that changes what they see."],
["Ask the agent to share their password.","Incorrect: never share credentials."],
["Clear the instance cache.","Incorrect: caching is not the cause of access differences."]
],0,"Impersonation is the standard way to test roles, ACLs and visibility.","low","navigation"],
["1.4","Which TWO are ways to add a Favorite in Next Experience? (Select TWO.)",[
["Select the star next to a module in the All menu.","Correct: starring a module adds a favorite."],
["Drag a list breadcrumb or record link into Favorites.","Correct: dragged items become favorites."],
["Create a new application menu.","Incorrect: menus are not favorites."],
["Edit sys_properties.","Incorrect: properties do not store favorites."]
],[0,1],"Favorites can be modules, lists with filters or records, and can be renamed and colour-coded.","low","navigation"],
["1.4","Global search returns no results for a record the requester insists exists. Which explanation fits?",[
["Search results respect ACLs, so the user may not have read access.","Correct: no access means no result."],
["Global search only indexes Incident.","Incorrect: it searches configured sources."],
["Global search shows only the user's own records.","Incorrect: it is not limited to own records."],
["The record must be tagged first.","Incorrect: tags are not required."]
],0,"Security applies everywhere, including search.","medium","acl"],
["2.1","While activating a plugin on a test instance, the administrator sees an option to load demo data. Which statement is correct?",[
["Demo data is optional and is best avoided on production because it is hard to remove cleanly.","Correct: load demo data deliberately, typically only in sub-production."],
["Demo data is required for the plugin to work.","Incorrect: it is optional."],
["Demo data is deleted automatically at the next upgrade.","Incorrect: it is not removed automatically."],
["Demo data only changes system properties.","Incorrect: it creates sample records."]
],0,"Choose demo data carefully; it creates sample records you may later need to clean up.","medium","install"],
["2.1","Which TWO statements about plugins and applications are correct? (Select TWO.)",[
["Activating a plugin can also activate the plugins it depends on.","Correct: dependencies are activated together."],
["Many plugins cannot be deactivated after activation.","Correct: test in sub-production first."],
["Store applications are edited freely like global scripts.","Incorrect: they are scoped and versioned."],
["Plugins can only be activated by ServiceNow support.","Incorrect: admins can activate most plugins."]
],[0,1],"Plugin activation is often one-way and pulls in dependencies.","medium","install"],
["2.2","A user hides two columns on the Incident list using the gear icon. Who sees the change?",[
["Only that user.","Correct: Personalize List affects only the current user."],
["Everyone with the itil role.","Incorrect: that would need Configure > List Layout."],
["All users of the instance.","Incorrect: personalization is personal."],
["Only administrators.","Incorrect."]
],0,"Personalize List is per user; Configure > List Layout changes the default for everyone.","low","forms"],
["2.2","An administrator wants every user to start with a particular user preference value but still let users change it. What should they configure?",[
["A sys_user_preference record with System set to true.","Correct: a system preference is the default for all users."],
["A Business Rule that resets the preference nightly.","Incorrect: overly complex and removes user choice."],
["A UI Policy on the user form.","Incorrect: UI Policies do not set preferences."],
["An ACL on sys_user_preference.","Incorrect: ACLs do not create defaults."]
],0,"System preferences provide defaults; individual preference records override them.","high","csa"],
["2.2","Which TWO tools change branding of the user interface? (Select TWO.)",[
["Themes in Next Experience (for example via Theme Builder).","Correct: themes control Next Experience colours and logos."],
["Basic Configuration system properties for the classic Core UI banner, colours and product name.","Correct: classic branding uses properties."],
["Transform Maps.","Incorrect: those are for imports."],
["Access Control rules.","Incorrect: ACLs control access."]
],[0,1],"Next Experience uses themes; classic UI uses Basic Configuration properties.","medium","csa"],
["2.2","An administrator modifies a baseline Script Include instead of creating a new one. What is the main consequence to plan for?",[
["Future upgrades will skip that record, so it must be reviewed and merged at each upgrade.","Correct: customising baseline objects creates skipped records."],
["The Script Include stops running immediately.","Incorrect: it still runs."],
["The instance can no longer be cloned.","Incorrect: cloning still works."],
["All update sets become invalid.","Incorrect."]
],0,"Prefer configuration over customisation to reduce upgrade effort.","high","csa"],
["2.3","A service desk wants a modern agent experience with tabs, contextual side panels and a tailored list of work, built with UI Builder. What should they use?",[
["A configurable workspace such as Service Operations Workspace.","Correct: workspaces are agent experiences built with UI Builder."],
["Employee Center.","Incorrect: that is for employees requesting help."],
["Service Portal widgets on the Core UI home page.","Incorrect: not the agent workspace experience."],
["A Visual Task Board.","Incorrect: VTBs are boards, not full workspaces."]
],0,"Workspaces target fulfillers; portals target requesters.","medium","navigation"],
["2.3","Which app should employees use on their phones to request items and read knowledge?",[
["Now Mobile","Correct: Now Mobile is the employee app."],
["ServiceNow Agent","Incorrect: that is for fulfillers."],
["Studio","Incorrect: a development tool."],
["Update Set Preview","Incorrect: not an app."]
],0,"Now Mobile is for employees; ServiceNow Agent is for fulfillers.","low","csa"],
["3.1","An agent right-clicks the value 'Network' in the Category column of an Incident list and chooses Filter Out. What happens?",[
["A condition Category is not Network is added to the current filter.","Correct: Filter Out excludes that value."],
["All Network incidents are deleted.","Incorrect."],
["The Category column is hidden.","Incorrect."],
["The list is grouped by Category.","Incorrect: that is Group By."]
],0,"Show Matching adds 'is', Filter Out adds 'is not'.","low","filters"],
["3.1","The breadcrumb reads: All > Active = true > Priority = 1 > Assignment group = Network. The user clicks the Priority = 1 breadcrumb. What is the result?",[
["The filter becomes Active = true > Priority = 1; conditions to the right are removed.","Correct: clicking a breadcrumb keeps it and removes later conditions."],
["Only Priority = 1 is removed.","Incorrect: that would be the x on that breadcrumb."],
["All conditions are removed.","Incorrect: that is clicking All."],
["The list is sorted by Priority.","Incorrect."]
],0,"Clicking a breadcrumb removes the conditions to its right.","medium","filters"],
["3.1","A team lead wants a saved filter that every member of her group can use, but nobody else. Which visibility option fits?",[
["Group","Correct: saved filters can be visible to Me, a Group or Everyone."],
["Everyone","Incorrect: too wide."],
["Me","Incorrect: too narrow."],
["Admin only","Incorrect: not an option."]
],0,"Saved filters and tags can be shared at the group level.","low","filters"],
["3.1","An agent double-clicks the State cell of an Incident in a list and changes it. Which TWO still apply to this list edit? (Select TWO.)",[
["ACLs on the record and field.","Correct: list editing honours security."],
["Business Rules on the table.","Correct: server logic runs on save."],
["Only client-side UI Policies; nothing on the server runs.","Incorrect: server rules do run."],
["Nothing; list edits bypass validation.","Incorrect."]
],[0,1],"List editing is a normal save: ACLs, Business Rules and Data Policies apply.","medium","filters"],
["3.1","Which encoded query matches 'active incidents with priority 1'?",[
["active=true^priority=1","Correct: ^ joins conditions with AND."],
["active=true^ORpriority=1","Incorrect: ^OR means OR."],
["active=true^NQpriority=1","Incorrect: ^NQ starts a new top-level OR query."],
["active+priority=1","Incorrect syntax."]
],0,"Copy query on the breadcrumb shows the encoded query; ^ is AND, ^OR is OR, ^NQ is a new query.","high","filters"],
["3.2","An agent wants to share the exact record with a colleague in chat. Which form context menu option helps?",[
["Copy URL","Correct: it copies the record's URL."],
["Show XML","Incorrect: shows the record XML."],
["Insert","Incorrect: creates a copy record."],
["Configure > Form Layout","Incorrect: changes the form."]
],0,"The form context menu includes Copy URL, Copy sys_id, Show XML, History, Templates and View.","low","forms"],
["3.2","A caller should be told that their laptop has been shipped, but the troubleshooting details must stay internal. Which TWO choices are correct? (Select TWO.)",[
["Put the shipping update in Additional comments.","Correct: comments are visible to the caller."],
["Put the troubleshooting details in Work notes.","Correct: work notes are internal."],
["Put both in Work notes.","Incorrect: the caller won't see the shipping update."],
["Put both in Additional comments.","Incorrect: exposes internal details."]
],[0,1],"Additional comments are customer-visible; Work notes are internal.","low","forms"],
["3.2","What does the (i) icon next to a reference field do?",[
["Previews the referenced record without leaving the form.","Correct: reference preview."],
["Deletes the referenced record.","Incorrect."],
["Opens dictionary configuration.","Incorrect."],
["Marks the field mandatory.","Incorrect."]
],0,"Reference fields offer lookup (magnifier) and preview (i) icons.","low","forms"],
["3.3","An administrator uses Form Layout to create a new field called u_vendor_code directly from the slushbucket. What has happened?",[
["A new dictionary entry was created on the table, which is a schema change.","Correct: Form Layout can create fields."],
["Only the form view changed.","Incorrect: a new column now exists."],
["A user preference was created.","Incorrect."],
["A UI Policy was created.","Incorrect."]
],0,"Adding existing fields is layout only; creating a new field is a schema change.","medium","dictionary"],
["3.3","An agent opens an Incident and the form shows the Default view. In which situation would a different view appear automatically?",[
["A view rule matches the user's conditions, roles or device.","Correct: view rules select views automatically."],
["The user personalised a list.","Incorrect: unrelated."],
["A template was applied.","Incorrect: templates fill values."],
["The record was tagged.","Incorrect."]
],0,"Views can be chosen manually or by view rules.","medium","forms"],
["3.3","Which TWO statements about Form Builder and Form Layout are correct? (Select TWO.)",[
["They change the form for all users who use that view.","Correct: they configure shared views."],
["Their changes are stored as metadata that update sets can capture.","Correct: form sections and elements are captured."],
["They only affect the user making the change.","Incorrect: that is personalisation."],
["They grant read access to added fields.","Incorrect: ACLs still apply."]
],[0,1],"Form configuration is shared and captured in update sets.","medium","forms"],
["3.4","A template for printer incidents fills Category, Assignment group and Short description. After an agent applies it, what is true?",[
["The fields are filled on the form but nothing is saved until the agent saves.","Correct: templates only populate."],
["A new Incident is saved immediately.","Incorrect."],
["The template becomes the default for the table.","Incorrect."],
["Fields not in the template are cleared.","Incorrect: only listed fields change."]
],0,"Applying a template sets values; saving is separate.","low","forms"],
["3.4","An agent has an existing Change open, edits the description, and chooses Insert. What happens?",[
["A new record is created from the current form values; the original record is not changed.","Correct: Insert creates a copy with the edits."],
["The original record is updated.","Incorrect: that is Update or Save."],
["Nothing, Insert only works on new forms.","Incorrect."],
["The record is duplicated with the old description.","Incorrect: current form values are used."]
],0,"Insert and Insert and Stay create new records from the form; Update and Save change the existing one.","high","forms"],
["3.4","Which TWO statements about templates are correct? (Select TWO.)",[
["A template can be personal, shared with groups, or global.","Correct: templates have user, group and global visibility."],
["A template can create related child records when applied.","Correct: next related/child templates exist."],
["A template enforces values on API inserts.","Incorrect: it only fills form values."],
["A template replaces a Data Policy.","Incorrect."]
],[0,1],"Templates speed data entry; they do not enforce data rules.","medium","forms"],
["3.5","A Change form needs chevrons across the top showing its stages. What should the administrator add?",[
["The Process flow formatter","Correct: it shows states as a flow."],
["An annotation","Incorrect: annotations are text."],
["A related list","Incorrect."],
["A new Choice field","Incorrect."]
],0,"Formatters add non-field elements like Activity, Process flow and Parent breadcrumbs.","medium","forms"],
["3.5","Subcategory choices must change when the agent picks a Category. What supports this without scripting?",[
["Make Subcategory a dependent field on Category with matching dependent values on its choices.","Correct: dependent fields filter choices."],
["Create a view rule.","Incorrect: view rules pick views."],
["Add an annotation.","Incorrect."],
["Use a template.","Incorrect."]
],0,"Dependent choice lists are configured in the dictionary and choice records.","medium","dictionary"],
["3.5","A related list must show records that don't reference the current record directly. What can provide it?",[
["A defined relationship (sys_relationship) with a query script.","Correct: defined relationships create custom related lists."],
["A dot-walked field","Incorrect: shows a single value."],
["A UI Policy","Incorrect."],
["A formatter","Incorrect."]
],0,"Defined relationships build related lists from custom queries.","high","forms"],
["3.6","An agent sets Impact = 1 and Urgency = 1 on an Incident and Priority updates to 1 - Critical. What caused this?",[
["The priority lookup (data lookup) that calculates Priority from Impact and Urgency.","Correct: Priority is derived."],
["A template.","Incorrect."],
["The agent's user preference.","Incorrect."],
["A Visual Task Board.","Incorrect."]
],0,"On Incident, Priority is calculated from Impact and Urgency.","low","csa"],
["3.6","Which TWO tables extend Task? (Select TWO.)",[
["Requested Item (sc_req_item)","Correct: RITMs are tasks."],
["Catalog Task (sc_task)","Correct: catalog tasks are tasks."],
["User (sys_user)","Incorrect."],
["Configuration Item (cmdb_ci)","Incorrect: its own hierarchy."]
],[0,1],"Many fulfilment records extend Task and share its fields.","medium","dictionary"],
["3.6","A service owner wants to know whether incidents are resolved within the agreed time. Which record tracks this per task?",[
["Task SLA (task_sla) records created from SLA definitions.","Correct: they track timers per task."],
["Approval records","Incorrect: decisions, not timing."],
["Knowledge feedback tasks","Incorrect."],
["Update set records","Incorrect."]
],0,"SLA definitions attach Task SLA records that measure response and resolution.","medium","csa"],
["3.6","Incoming network incidents should automatically get the Network Support assignment group. Which TWO can do this without a custom script? (Select TWO.)",[
["An assignment rule","Correct: assigns based on conditions."],
["A data lookup rule","Correct: sets values based on a matcher table."],
["A UI Policy","Incorrect: cannot set assignment on the server."],
["A tag","Incorrect."]
],[0,1],"Assignment rules and data lookups (or predictive intelligence) automate assignment.","medium","csa"],
["3.7","A manager opens an Incident list filtered to her team and wants a board from it quickly. What is the simplest way?",[
["Right-click the list header and choose Show Visual Task Board.","Correct: creates a board from the list."],
["Create a new table for cards.","Incorrect."],
["Build a dashboard.","Incorrect."],
["Export to Excel.","Incorrect."]
],0,"Lists offer Show Visual Task Board from the context menu.","low","csa"],
["3.7","On a Flexible board, an agent drags an Incident card to a lane called 'Waiting on vendor'. What happens to the Incident's State field?",[
["Nothing; Flexible lanes are labels and don't update the record.","Correct: only Guided boards update a field."],
["State changes to Waiting on vendor.","Incorrect: that is Guided behaviour."],
["The incident is closed.","Incorrect."],
["The card is deleted.","Incorrect."]
],0,"Freeform and Flexible lanes are free labels; Guided lanes map to a field.","medium","csa"],
["3.8","A director wants a trend of the weekly open-incident backlog over the last year, including weeks before today. Which approach fits?",[
["A Performance Analytics indicator that collects scores on a schedule.","Correct: indicators store historical snapshots."],
["A single score report of current open incidents.","Incorrect: shows only now."],
["A list report sorted by date.","Incorrect: not a backlog trend."],
["A Visual Task Board.","Incorrect."]
],0,"Reports show live data; PA stores scores over time.","high","csa"],
["3.8","A dashboard is shared with all employees. An employee without access to HR cases opens it. What do they see in an HR case widget?",[
["Only data their ACLs allow, so likely no HR case data.","Correct: sharing a dashboard does not bypass ACLs."],
["All HR case data, because the dashboard is shared.","Incorrect."],
["An error that deletes the dashboard.","Incorrect."],
["The owner's view of the data.","Incorrect."]
],0,"Dashboard sharing controls who can open it; ACLs control the data.","medium","acl"],
["3.8","Which visualization best shows a single number such as 'Open P1 incidents' on a dashboard?",[
["Single score","Correct: one aggregate value."],
["Pie chart","Incorrect: shows proportions."],
["Pivot table","Incorrect: multidimensional."],
["Heatmap","Incorrect: two dimensions."]
],0,"Pick the visualization that matches the question.","low","csa"],
["3.9","A notification should go to whoever is in the Assigned to field. Where is this configured?",[
["Who will receive > Users/Groups in fields, selecting Assigned to.","Correct: recipients can come from fields."],
["When to send > Conditions.","Incorrect: that controls when."],
["What it will contain > Subject.","Incorrect."],
["Event Registry.","Incorrect."]
],0,"When, Who and What are the three parts of a notification.","low","csa"],
["3.9","An agent updates an Incident and wonders why he didn't receive the notification everyone else got. Which setting is the most likely cause?",[
["Send to event creator is unchecked.","Correct: the person who made the change is excluded."],
["The notification weight is 0.","Incorrect: weight 0 always sends."],
["Work notes are empty.","Incorrect."],
["The email template is missing.","Incorrect: others received it."]
],0,"Testing your own changes? Check Send to event creator.","medium","csa"],
["3.9","Two notifications on the same Incident would email the same user: one with weight 10, one with weight 20. What happens?",[
["Only the weight 20 notification is sent.","Correct: the highest weight wins for the same recipient and record."],
["Both are sent.","Incorrect: weight suppresses the lower one."],
["Only weight 10 is sent.","Incorrect."],
["Neither is sent.","Incorrect."]
],0,"Weight 0 notifications are always sent; otherwise only the highest weight goes out.","high","csa"],
["3.9","Which TWO correctly insert record data into a notification message? (Select TWO.)",[
["${short_description}","Correct: field variable."],
["${caller_id.email}","Correct: dot-walked variable."],
["{{short_description}}","Incorrect syntax."],
["$(short_description)","Incorrect syntax."]
],[0,1],"Use ${field} and dot-walking; mail scripts use ${mail_script:name}.","medium","csa"],
["3.9","A Business Rule calls gs.eventQueue('incident.escalated', current). The notification never fires. Which TWO should the administrator check first? (Select TWO.)",[
["That incident.escalated is registered in the Event Registry and appears in the event log.","Correct: events must be registered and processed."],
["That a notification is set to send When Event is fired for incident.escalated.","Correct: an event alone sends nothing."],
["That the user has the knowledge role.","Incorrect."],
["That the Incident form has an annotation.","Incorrect."]
],[0,1],"Event → registered event → notification on that event → email log.","high","csa"]
]);

/* CSA depth set B (November 2026): Domains 4-6. Original exam-level scenarios covering blueprint sub-topics
 * not asked by the first question sets. Written from ServiceNow documentation; not exam content.
 */
addCsaQuestions([
["4.1","A knowledge base uses the approval publish workflow. An author selects Publish on a draft article. What state does the article move to?",[
["Review, waiting for approval before it becomes Published.","Correct: approval publish routes through Review."],
["Published immediately.","Incorrect: that is the Instant Publish workflow."],
["Pending retirement.","Incorrect: that is part of retiring an article."],
["Outdated.","Incorrect: Outdated marks a superseded version, not a newly submitted one."]
],0,"Approval publish: Draft → Review → Published. Instant publish skips Review.","medium","knowledge"],
["4.1","With article versioning enabled, an author edits a published article to fix a typo. What happens while the edit is in progress?",[
["A new draft version is checked out; the current published version stays visible to readers.","Correct: versioning keeps the live article published."],
["The article is unpublished until the edit is approved.","Incorrect: readers keep seeing the published version."],
["The edit is applied to the published article immediately.","Incorrect: edits go to a new version."],
["A duplicate article with a new number is created.","Incorrect: it is a new version of the same article."]
],0,"Versioning separates the live version from the version being edited.","high","knowledge"],
["4.1","Which TWO happen when a reader flags a published article as inaccurate? (Select TWO.)",[
["A feedback task is created for the article's owner group to review.","Correct: flagging creates feedback work."],
["The flag reason is recorded with the article's feedback.","Correct: flags are captured as feedback."],
["The article is retired automatically.","Incorrect: a human decides."],
["The reader is granted Can Contribute.","Incorrect: feedback grants no rights."]
],[0,1],"Ratings, helpful votes, comments and flags feed article improvement.","medium","knowledge"],
["4.1","Articles should disappear from search after their content becomes invalid on 31 March. What should the author set?",[
["The Valid to date.","Correct: articles past Valid to stop appearing."],
["Cannot Read user criteria for everyone.","Incorrect: hides it, but is not the date-based mechanism."],
["A low star rating.","Incorrect: ratings don't expire articles."],
["A different knowledge category.","Incorrect: categories organise, they don't expire."]
],0,"Valid to controls article expiry.","low","knowledge"],
["4.1","Agents resolving incidents should be able to turn a good resolution into a draft article with minimal effort. What supports this?",[
["Creating knowledge from the Incident (Knowledge checkbox or Create Knowledge action).","Correct: drafts can be generated from incidents."],
["Importing incidents into kb_knowledge with a transform map.","Incorrect: heavy and not the intended workflow."],
["Adding a Work notes template.","Incorrect: notes aren't articles."],
["A Business Rule that copies every incident into a knowledge base.","Incorrect: creates low-quality content."]
],0,"Knowledge creation from incidents is a core KCS-style practice.","medium","knowledge"],
["4.2","A catalog item 'Executive laptop' has Available for: All employees and Not available for: Contractors. A contractor browses the catalog. What happens?",[
["The contractor cannot see or order the item, because Not available for takes precedence.","Correct: Not available for wins."],
["The contractor can order it, because Available for includes all employees.","Incorrect: Not available for wins."],
["The contractor sees it but cannot add it to the cart.","Incorrect: it is hidden."],
["Access depends only on the itil role.","Incorrect: user criteria decide catalog visibility."]
],0,"Not available for always overrides Available for.","medium","csa"],
["4.2","A variable should show only when 'Need a monitor?' is Yes. Which TWO mechanisms can do this? (Select TWO.)",[
["A Catalog UI Policy on the item or variable set.","Correct: catalog UI policies act on variables."],
["A Catalog Client Script using g_form.setDisplay().","Correct: catalog client scripts can show or hide variables."],
["A table UI Policy on sc_req_item.","Incorrect: table UI policies act on fields, not catalog variables during ordering."],
["An ACL on the variable's table.","Incorrect: ACLs do not drive dynamic form behaviour."]
],[0,1],"Catalog UI Policies and Catalog Client Scripts work on variables.","medium","csa"],
["4.2","An employee orders a laptop and a docking station in one cart checkout. Which structure results?",[
["One Request (REQ) containing two Requested Items (RITMs).","Correct: one checkout, one REQ, one RITM per item."],
["Two Requests, each with one RITM.","Incorrect: one checkout produces one REQ."],
["One RITM with two Catalog Tasks and no REQ.","Incorrect: a REQ is always created."],
["Two Incidents.","Incorrect: catalog items create requests."]
],0,"REQ = the order; RITM = each item; SCTASK = fulfilment work.","low","csa"],
["4.2","A manager orders a phone for a new hire who is already in the User table. Which field records who will receive it?",[
["Requested for","Correct: lets you order on behalf of someone else."],
["Opened by","Incorrect: that is the person who placed the order."],
["Assigned to","Incorrect: that is the fulfiller."],
["Watch list","Incorrect: only for notifications."]
],0,"Requested for supports ordering on behalf of others.","low","csa"],
["4.2","An onboarding order guide asks 'Department?' first, then adds different items for Sales and Engineering, and every item should reuse the employee's start date answer. Which TWO features does it use? (Select TWO.)",[
["Rule base to add items based on the initial answers.","Correct: rule base conditions choose items."],
["Cascade variables to pass the start date to the ordered items.","Correct: cascading avoids re-entering answers."],
["Record producer to create an Incident.","Incorrect: not part of order guides."],
["Multi-row variable set for each department.","Incorrect: MRVS collects tabular rows."]
],[0,1],"Order guide = initial questions + rule base + cascaded variables.","high","csa"],
["4.2","How is a catalog item's fulfilment process (approvals and Catalog Tasks) usually defined in current releases?",[
["A flow built in Workflow Studio attached to the item.","Correct: flows are the recommended fulfilment engine."],
["A UI Policy on the item.","Incorrect: UI Policies handle form behaviour."],
["A knowledge article linked to the item.","Incorrect: articles inform, they don't fulfil."],
["A Transform Map.","Incorrect: used for imports."]
],0,"Use a flow; legacy workflows and execution plans still exist on older items.","medium","workflow"],
["4.3","A flow must run every weekday at 07:00 to find overdue approvals and send reminders. Which trigger type fits?",[
["Scheduled trigger","Correct: date/time-based triggers run flows on a schedule."],
["Record created trigger","Incorrect: fires on inserts."],
["Service Catalog trigger","Incorrect: fires for catalog requests."],
["Inbound email trigger","Incorrect: fires on received email."]
],0,"Triggers: record, scheduled and application (such as Service Catalog or inbound email).","low","workflow"],
["4.3","A flow must loop through each Catalog Task of a request and close it. Which flow logic is designed for this?",[
["For Each, over the records returned by a Look Up Records action.","Correct: For Each iterates a list."],
["If / Else","Incorrect: branches, doesn't loop."],
["Wait for condition","Incorrect: pauses until something becomes true."],
["End flow","Incorrect: stops the flow."]
],0,"Look Up Records then For Each is the standard loop pattern.","medium","workflow"],
["4.3","A newly built flow never runs when matching records are updated. Testing it manually works. What is the most likely cause?",[
["The flow was saved but not Activated.","Correct: only active flows respond to triggers."],
["The flow has no subflow.","Incorrect: subflows are optional."],
["The trigger table has no ACLs.","Incorrect: flows run independently of a missing ACL."],
["Test mode permanently disables triggers.","Incorrect: testing doesn't disable triggers."]
],0,"Save ≠ Activate; check Execution details after activation.","medium","workflow"],
["4.3","A flow creates records the initiating employee is not allowed to create. Which flow setting most directly affects this?",[
["Run as: System user versus the user who initiates the session.","Correct: Run as decides whose access the flow uses."],
["The flow's description.","Incorrect: documentation only."],
["The trigger's table label.","Incorrect: labels don't affect access."],
["The flow's category.","Incorrect: organisational only."]
],0,"Run as determines whose permissions the flow uses.","high","workflow"],
["4.3","A team must send a Slack message from a flow without writing integration code. What should they use?",[
["The Slack spoke's actions from Integration Hub.","Correct: spokes package third-party actions."],
["A Visual Task Board.","Incorrect: boards don't call external systems."],
["A Display Business Rule.","Incorrect: display rules run on form load."],
["An Import Set.","Incorrect: imports bring data in."]
],0,"Spokes provide ready-made actions for other systems; some require a subscription.","medium","workflow"],
["4.3","Which TWO are logic elements available in a Workflow Studio flow? (Select TWO.)",[
["Do the following in parallel","Correct: runs branches at the same time."],
["Wait for a duration","Correct: pauses for a set time."],
["Reverse if false","Incorrect: that is a UI Policy setting."],
["Coalesce","Incorrect: that is an import setting."]
],[0,1],"Flow logic: If/Else, For Each, parallel, waits, decisions, Try, Go back to, End.","medium","workflow"],
["4.4","An employee chats with Virtual Agent but the topic can't resolve the issue. What lets the conversation continue with a person?",[
["A Live agent transfer to Agent Chat.","Correct: hands off to a human agent queue."],
["A Knowledge article link only.","Incorrect: doesn't connect a person."],
["Ending the conversation with the Closing topic.","Incorrect: closes, doesn't transfer."],
["A Catalog UI Policy.","Incorrect."]
],0,"Topics can collect input, call actions and hand off to live agents.","low","csa"],
["4.4","Several topics all need the same 'verify the user's device' steps. What promotes reuse?",[
["A topic block called from each topic.","Correct: topic blocks are reusable conversation pieces."],
["Copying the nodes into each topic.","Incorrect: works but is hard to maintain."],
["A Script Include.","Incorrect: server code, not conversation flow."],
["A variable set.","Incorrect: belongs to the Service Catalog."]
],0,"Topic blocks are the conversation equivalent of subflows.","medium","csa"],
["4.4","Which TWO are channels where employees can use Virtual Agent? (Select TWO.)",[
["Microsoft Teams","Correct: a supported channel."],
["The web client in Employee Center or Service Portal","Correct: a supported channel."],
["The update set preview page","Incorrect."],
["The sys_dictionary list","Incorrect."]
],[0,1],"Virtual Agent runs on portals, collaboration tools and mobile.","low","csa"],
["5.1","Which TWO fields does the platform add automatically to every table? (Select TWO.)",[
["sys_created_by","Correct: system column."],
["sys_mod_count","Correct: counts updates."],
["u_owner","Incorrect: u_ is custom."],
["assignment_group","Incorrect: inherited from Task, not on every table."]
],[0,1],"Every table gets sys_id, created/updated by and on, and sys_mod_count.","low","dictionary"],
["5.1","A field must hold several Users (for example Watch list). Which field type fits?",[
["List (glide_list) referencing sys_user.","Correct: a list holds multiple references."],
["Reference","Incorrect: holds one record."],
["Choice","Incorrect: fixed values."],
["Journal","Incorrect: notes history."]
],0,"List fields store several sys_ids; Reference stores one.","medium","dictionary"],
["5.1","Where are the selectable values of a Choice field such as Incident Category stored?",[
["sys_choice","Correct: choice list records."],
["sys_db_object","Incorrect: table definitions."],
["sys_properties","Incorrect: system properties."],
["sys_user_preference","Incorrect: user preferences."]
],0,"sys_db_object = tables, sys_dictionary = fields, sys_choice = choices, sys_documentation = labels.","medium","dictionary"],
["5.1","Many Users can belong to many Projects, and each membership needs its own role field. What models this?",[
["A many-to-many (m2m) table with a reference to each side plus the role field.","Correct: m2m tables hold relationship attributes."],
["A Reference field on User.","Incorrect: allows only one project."],
["A Choice field on Project.","Incorrect."],
["A Database View.","Incorrect: read-only joins."]
],0,"Use m2m tables when relationships need attributes.","high","dictionary"],
["5.1","An administrator creates a new table and ticks the options for a module and role. Which TWO are created? (Select TWO.)",[
["An application menu/module to open the table.","Correct: navigation is created."],
["A user role with ACLs for the new table.","Correct: a default role and access controls."],
["Records copied from Incident.","Incorrect: a new table starts empty."],
["An update set for every user.","Incorrect."]
],[0,1],"Table creation can scaffold navigation, a role and ACLs.","medium","dictionary"],
["5.1","A child table needs the inherited field 'Category' to be mandatory only on the child. Which TWO statements are correct? (Select TWO.)",[
["Use a dictionary override on the child table.","Correct: overrides change inherited properties per child."],
["The child cannot delete the inherited field.","Correct: inherited fields cannot be removed from a child."],
["Edit the parent field so it is mandatory everywhere.","Incorrect: affects all child tables."],
["Create a duplicate field on the child with the same name.","Incorrect: name collisions are not allowed."]
],[0,1],"Overrides change properties; they don't remove inherited fields.","high","dictionary"],
["5.2","A user has no ACL issues on the Incident table but cannot see the Close notes field. Which ACL is evaluated for that field first?",[
["incident.close_notes","Correct: the most specific match is checked first."],
["task.close_notes","Incorrect: checked only if no incident.close_notes rule exists."],
["*.close_notes","Incorrect: the most generic level."],
["incident.*","Incorrect: generic field rule for the table."]
],0,"Field ACL order: table.field → parent.field → *.field. The most specific match decides.","high","acl"],
["5.2","Two read ACLs exist for incident.u_salary at the same level. The user passes one and fails the other. What is the result?",[
["Access granted: passing any one matching ACL at that level is enough.","Correct: matching Allow-If rules are OR'd."],
["Access denied: all matching ACLs must pass.","Incorrect: within one ACL all conditions must pass, but matching ACLs are alternatives."],
["Access depends on which ACL was created first.","Incorrect."],
["Access granted only to admin.","Incorrect."]
],0,"Within one ACL: roles AND condition AND script. Across matching ACLs: any one (unless a Deny-Unless applies).","high","acl"],
["5.2","Which TWO statements describe the requirements inside a single ACL? (Select TWO.)",[
["The user needs one of the listed roles (if any).","Correct: roles in one ACL are alternatives."],
["The condition and the script must also evaluate to true.","Correct: roles, condition and script must all pass."],
["Passing the condition alone is enough.","Incorrect: all three parts must pass."],
["The script is ignored when roles are listed.","Incorrect."]
],[0,1],"Roles OR'd; then roles AND condition AND script.","medium","acl"],
["5.2","An administrator wants to understand why a specific user is denied write access to a record. Which TWO tools help? (Select TWO.)",[
["Session debug: Debug Security Rules.","Correct: shows ACL evaluation per element."],
["Access Analyzer.","Correct: analyses access for a user, role or group."],
["Transform history.","Incorrect: for imports."],
["Update set preview.","Incorrect: for deployments."]
],[0,1],"Debug security rules and Access Analyzer explain ACL outcomes.","medium","acl"],
["5.2","A company gives the itil role to 400 agents individually. What is the recommended practice?",[
["Grant roles to groups and manage membership.","Correct: group-based role assignment scales and is auditable."],
["Give every agent admin.","Incorrect: violates least privilege."],
["Remove roles and rely on UI Policies.","Incorrect: UI Policies are not security."],
["Create one ACL per user.","Incorrect: unmanageable."]
],0,"Users inherit group roles; roles can contain other roles.","low","acl"],
["5.2","A role 'itil_admin' contains the role 'itil'. A user is granted itil_admin. What is true?",[
["The user also has itil, because contained roles are inherited.","Correct: role inheritance."],
["The user has only itil_admin.","Incorrect: contained roles are granted too."],
["The user must also be added to the itil group.","Incorrect: not required."],
["The user loses itil.","Incorrect."]
],0,"Roles can contain roles; granting the parent grants the children.","medium","acl"],
["5.2","Which role distinguishes internal employees from external users such as customers in many baseline ACLs?",[
["snc_internal","Correct: internal users get snc_internal; external users snc_external."],
["public","Incorrect: for unauthenticated access."],
["security_admin","Incorrect: elevated role for ACL administration."],
["knowledge_admin","Incorrect."]
],0,"Explicit roles (snc_internal/snc_external) help separate user populations.","high","acl"],
["5.3","A transform map coalesces on two fields: Email and Employee number. An incoming row matches a user's Email but not the Employee number. What happens?",[
["A new record is inserted, because all coalesce fields must match to update.","Correct: multiple coalesce fields work as AND."],
["The matching user is updated.","Incorrect: both must match."],
["The row is always rejected.","Incorrect: unmatched rows insert by default."],
["The user with that Email is deleted.","Incorrect."]
],0,"Choose coalesce fields carefully; multi-field coalesce requires every field to match.","high","import"],
["5.3","During a transform, a row's Department value does not exist in the Department table. Which TWO outcomes can the administrator configure for that reference field? (Select TWO.)",[
["Create the missing Department record.","Correct: choice/reference action can create."],
["Reject or ignore the row.","Correct: reject or ignore are options."],
["Automatically assign the admin user's department.","Incorrect: not a built-in action."],
["Convert the field to a string permanently.","Incorrect."]
],[0,1],"Reference and choice handling: create, ignore or reject.","high","import"],
["5.3","An onBefore transform script must skip rows whose status is 'Test'. What does it set?",[
["ignore = true","Correct: ignore skips the current row."],
["current.setAbortAction(true)","Incorrect: that is a Business Rule pattern."],
["coalesce = false","Incorrect: coalesce is set on field maps."],
["g_form.clearValue()","Incorrect: client API."]
],0,"Transform script events: onStart, onBefore, onAfter, onComplete, onChoiceCreate, onForeignInsert, onReject.","high","import"],
["5.3","An administrator returns after two weeks and cannot find an old import set's staging rows. What is the most likely reason?",[
["The Import Set Deleter job removes import sets older than 7 days by default.","Correct: staging data is cleaned up."],
["Import sets are deleted when the browser closes.","Incorrect."],
["The target records were deleted.","Incorrect: target data remains."],
["Update sets removed them.","Incorrect."]
],0,"Staging data is temporary; target records persist.","medium","import"],
["5.3","Which TWO data source types can feed an Import Set? (Select TWO.)",[
["JDBC database (often via a MID Server)","Correct."],
["Excel or CSV file","Correct."],
["Update set XML","Incorrect: that is a deployment artefact."],
["A Visual Task Board","Incorrect."]
],[0,1],"Files (CSV, Excel, XML, JSON), JDBC, LDAP, REST (Integration Hub) and custom scripts.","low","import"],
["5.3","Incidents are being imported with a Location reference, but the Location table is still empty. What should happen first?",[
["Load the foundation data (locations, users, groups) before the records that reference it.","Correct: references need targets."],
["Disable all ACLs.","Incorrect: unsafe and irrelevant."],
["Coalesce on sys_id.","Incorrect: incoming data rarely has sys_ids."],
["Commit an update set.","Incorrect: update sets don't carry data."]
],0,"Import order matters: foundation data first.","medium","import"],
["5.4","An outage on a database server should show which application services are affected. What provides this view?",[
["CI relationships (for example Depends on::Used by) shown in a dependency view.","Correct: relationships show upstream impact."],
["A tag on the server CI.","Incorrect: tags don't model dependencies."],
["A knowledge article.","Incorrect."],
["The server's sys_mod_count.","Incorrect."]
],0,"Relationships in cmdb_rel_ci power impact analysis.","medium","cmdb"],
["5.4","Which TWO are common ways to populate the CMDB? (Select TWO.)",[
["Discovery using a MID Server","Correct."],
["Service Graph Connectors or imports through the IRE","Correct."],
["Update sets","Incorrect: they move configuration."],
["Form templates","Incorrect."]
],[0,1],"Automated sources plus the IRE keep CI data reliable.","medium","cmdb"],
["5.4","A CMDB manager wants to measure duplicate, orphan and stale CIs. Which capability fits?",[
["CMDB Health (correctness metrics)","Correct: completeness, correctness and compliance."],
["Security Center hardening score","Incorrect: instance security."],
["Visual Task Boards","Incorrect."],
["Knowledge feedback","Incorrect."]
],0,"CMDB Health: completeness, correctness (duplicates, orphans, staleness) and compliance.","medium","cmdb"],
["5.4","Under CSDM, which record represents the deployed, running instance of a business application in production?",[
["Application service","Correct: the operational instance."],
["Business application","Incorrect: the portfolio record."],
["Service offering","Incorrect: a consumable commitment."],
["Location","Incorrect: foundation data."]
],0,"Business application (portfolio) vs application service (deployed instance).","high","cmdb"],
["5.4","Who manages CI classes, their attributes and identification rules?",[
["The CMDB administrator using CI Class Manager.","Correct."],
["Any user through the Favorites menu.","Incorrect."],
["The Import Set Deleter.","Incorrect."],
["The notification weight setting.","Incorrect."]
],0,"CI Class Manager is the hub for class hierarchy and identification.","low","cmdb"],
["5.5","A security lead wants to know how many privileged accounts lack MFA and how many logins failed this week. Where should she look?",[
["The Security posture dashboard in ServiceNow Security Center.","Correct: login protection and user sections show this."],
["The CMDB Health dashboard.","Incorrect: CI data quality."],
["Update set logs.","Incorrect."],
["Visual Task Boards.","Incorrect."]
],0,"Security posture covers users, login protection, hardening, trends and data protection.","medium","sec"],
["5.5","Which TWO are capabilities of ServiceNow Security Center? (Select TWO.)",[
["A security scanner with scan suites, custom checks and scan comparison.","Correct."],
["Security metrics with targets and thresholds.","Correct."],
["Automatic deletion of non-compliant users.","Incorrect."],
["Committing update sets.","Incorrect."]
],[0,1],"Security Center: hardening score, metrics, scanner, notifications and posture dashboards.","medium","sec"],
["5.5","How is the hardening compliance score kept current?",[
["Recalculate it on demand or let the monthly scheduled job (SC - Calculate Compliance Monthly) run.","Correct."],
["It updates only when the instance is upgraded.","Incorrect."],
["Users rate it.","Incorrect."],
["It is copied from the vendor's website.","Incorrect."]
],0,"The score reflects hardening settings and is recalculated manually or on a schedule.","high","sec"],
["5.6","Which TWO are ServiceNow's responsibility in the shared responsibility model? (Select TWO.)",[
["Physical security of the data centres.","Correct."],
["Patching and operating the platform infrastructure.","Correct."],
["Deciding which users get the admin role.","Incorrect: a customer decision."],
["Classifying the customer's sensitive data.","Incorrect: a customer responsibility."]
],[0,1],"ServiceNow runs the platform; customers govern access, data and configuration.","low","csa"],
["5.6","A customer wants MFA for all administrators. Whose responsibility is configuring it?",[
["The customer's: authentication configuration (SSO/MFA) is part of instance governance.","Correct."],
["ServiceNow's: MFA is applied automatically to every account.","Incorrect: the customer configures it."],
["The identity provider vendor alone, never the customer.","Incorrect: the customer chooses and configures."],
["Nobody, MFA is not supported.","Incorrect."]
],0,"Identity and access settings are customer responsibilities.","low","sec"],
["6.1","Two UI Policies act on the same field: Order 100 makes it visible, Order 200 hides it. Both conditions are true. What does the user see?",[
["The field is hidden: the higher Order runs later and wins.","Correct."],
["The field is visible: the lower Order wins.","Incorrect."],
["An error message.","Incorrect."],
["It depends on the user's role.","Incorrect."]
],0,"UI Policies run in Order; later (higher) ones override earlier ones.","high","rule"],
["6.1","A UI Policy action tries to hide the empty mandatory field 'Close code'. What happens?",[
["The field stays visible: a mandatory field without a value can't be hidden or made read-only.","Correct: mandatory takes precedence."],
["The field hides and the form can be submitted without it.","Incorrect."],
["The form refuses to load.","Incorrect."],
["The field becomes optional.","Incorrect."]
],0,"Mandatory wins over hide and read-only until a value is entered.","high","rule"],
["6.1","A UI Policy on the Task table should also apply on Incident and Problem forms. Which setting enables this?",[
["Inherit","Correct: applies to child tables."],
["Global","Incorrect: controls views, not tables."],
["On load","Incorrect: controls when it runs."],
["Reverse if false","Incorrect."]
],0,"Inherit = child tables; Global = all views.","medium","rule"],
["6.1","Which TWO statements about UI Policies and Client Scripts are correct? (Select TWO.)",[
["onLoad Client Scripts run before UI Policies.","Correct."],
["A UI Policy can run client script via Execute if true / Execute if false.","Correct."],
["UI Policies run on the server during imports.","Incorrect: use a Data Policy."],
["Client Scripts can't change field visibility.","Incorrect: g_form can."]
],[0,1],"Use UI Policies for simple behaviour; scripts for complex logic.","medium","rule"],
["6.1","A field must be mandatory for form users and for REST and import inserts. What is the most direct configuration?",[
["A Data Policy (optionally also applied as a UI policy).","Correct: data policies enforce on the server and can also apply on forms."],
["Two UI Policies.","Incorrect: client-side only."],
["An onSubmit Client Script.","Incorrect: client-side only."],
["A view rule.","Incorrect."]
],0,"Data Policy enforces data rules for every entry point.","medium","rule"],
["6.2","Self-service users must only ever see their own incidents in any list or search. Which Business Rule type is designed for this?",[
["A before query Business Rule that adds a condition to every query.","Correct: query rules restrict returned rows."],
["An after insert Business Rule.","Incorrect: runs after saves."],
["A display Business Rule.","Incorrect: runs when a form loads."],
["An async update Business Rule.","Incorrect."]
],0,"Query Business Rules restrict rows before they're returned; still pair with ACLs.","high","rule"],
["6.2","A Business Rule must stop an Incident from being saved without a Close code when State = Closed. Which TWO are needed? (Select TWO.)",[
["A before update Business Rule.","Correct: before rules can stop the save."],
["current.setAbortAction(true) with a message.","Correct: aborts the database operation."],
["An async Business Rule.","Incorrect: runs after the save, too late."],
["g_form.setMandatory() in the rule.","Incorrect: client API."]
],[0,1],"Validate in before rules; abort with setAbortAction(true).","medium","rule"],
["6.2","A rule should set Assignment group whenever Category changes to Network, with no scripting. Which TWO settings achieve this? (Select TWO.)",[
["When to run filter condition: Category changes to Network.","Correct: no-code condition."],
["Actions tab: Set field values Assignment group = Network Support.","Correct: no-code action."],
["Advanced tab script with g_form.setValue().","Incorrect: client API."],
["A display rule with g_scratchpad.","Incorrect."]
],[0,1],"Business Rules can run without code using filter conditions and the Actions tab.","medium","rule"],
["6.2","Three before update Business Rules have Order 50, 100 and 300. Which runs first?",[
["Order 50","Correct: lower order runs first."],
["Order 300","Incorrect."],
["Order 100, because it is the default","Incorrect."],
["They run in random order","Incorrect."]
],0,"Order controls sequence: lower first.","low","rule"],
["6.2","In an update Business Rule, how can a script detect that State changed from New to In Progress?",[
["Compare previous.state with current.state.","Correct: previous holds pre-update values."],
["Read g_form.getValue('state').","Incorrect: client side."],
["Check sys_mod_count only.","Incorrect: counts updates, not values."],
["Query the Import Set.","Incorrect."]
],0,"previous is available in update (and delete) rules.","medium","rule"],
["6.3","A developer works in two scoped applications on the same day. Where are her changes recorded?",[
["In the current update set for each application scope; each scope has its own current set.","Correct."],
["All in the Default update set of global.","Incorrect."],
["In the first update set she selected, regardless of scope.","Incorrect."],
["Nowhere until she exports XML.","Incorrect."]
],0,"One current update set per user per scope.","high","updates"],
["6.3","A Business Rule is edited five times while one update set is current. How many customer update records for that rule are in the set?",[
["One, holding the latest version.","Correct: sys_update_xml keeps the latest version per object."],
["Five, one per edit.","Incorrect."],
["Zero until the set is completed.","Incorrect."],
["Two: original and latest.","Incorrect."]
],0,"The update set stores the newest version of each changed object.","medium","updates"],
["6.3","Three completed update sets must be moved and committed together in the right order. Which TWO features help? (Select TWO.)",[
["Batch them under a parent update set.","Correct: batches preview and commit together."],
["Merge them into one update set.","Correct: merging combines changes."],
["Import them through an Import Set.","Incorrect."],
["Tag them.","Incorrect."]
],[0,1],"Batching keeps sets related; merging creates a single set.","medium","updates"],
["6.3","After committing an update set in test, a serious defect appears. What can quickly undo the change?",[
["Back out the committed update set.","Correct."],
["Delete the update set record on the source instance.","Incorrect: doesn't change the target."],
["Run the Import Set Deleter.","Incorrect."],
["Clear the browser cache.","Incorrect."]
],0,"Committed update sets can be backed out.","medium","updates"],
["6.3","A test instance needs update sets directly from the development instance. What should be configured on test?",[
["An Update source pointing to the development instance.","Correct: retrieve completed sets from the remote instance."],
["A JDBC data source.","Incorrect: for imports."],
["A Transform Map.","Incorrect."],
["A notification.","Incorrect."]
],0,"Retrieve from remote instances or import exported XML.","low","updates"],
["6.3","Preview shows 'Could not find a record in sys_user_group for column group referenced in this update'. What is the best action?",[
["Create or move the missing group on the target (it's data), then preview again and commit.","Correct: groups are data and aren't captured in update sets."],
["Accept remote update and ignore the reference.","Incorrect: leaves a broken reference."],
["Back out the source instance.","Incorrect."],
["Commit without previewing.","Incorrect: preview problems must be resolved."]
],0,"Missing data references are a common preview problem; move data separately.","high","updates"],
["6.4","A form must show an error under the Email field when its format is invalid, without stopping other input. Which API fits?",[
["g_form.showFieldMsg('email', '…', 'error')","Correct: field-level message."],
["gs.addInfoMessage()","Incorrect: server-side session message."],
["current.setAbortAction(true)","Incorrect: server-side abort."],
["GlideRecord.update()","Incorrect."]
],0,"g_form manages fields and messages on the client.","medium","rule"],
["6.4","A server script must find all active P1 incidents. Which TWO lines are required? (Select TWO.)",[
["var gr = new GlideRecord('incident'); gr.addQuery('active', true); gr.addQuery('priority', 1);","Correct: build the query."],
["gr.query(); while (gr.next()) { … }","Correct: run and iterate."],
["g_form.getValue('priority')","Incorrect: client API."],
["gs.getUserID()","Incorrect: returns the current user."]
],[0,1],"GlideRecord: new → addQuery → query → next.","medium","rule"],
["6.4","An administrator must run a one-time server script to fix data in a sub-production instance. Which TWO tools are appropriate? (Select TWO.)",[
["Scripts - Background","Correct: runs immediately (admin, often needs elevation)."],
["A Fix Script","Correct: repeatable and can be captured in an update set."],
["An onLoad Client Script","Incorrect: runs in users' browsers."],
["A UI Policy","Incorrect."]
],[0,1],"Use background or fix scripts for one-off server work, tested first.","medium","rule"],
["6.4","A Script Include must be called from a Client Script with GlideAjax. What must be true of it?",[
["It is marked Client callable (extending AbstractAjaxProcessor).","Correct."],
["It is a display Business Rule.","Incorrect."],
["It is in the global scope only.","Incorrect: scoped ones can be client callable too."],
["It uses g_form.","Incorrect: server code can't use g_form."]
],0,"Client callable Script Includes are the server side of GlideAjax.","medium","rule"],
["6.4","Why should Client Scripts avoid GlideRecord queries?",[
["Client-side GlideRecord is synchronous and slow; use GlideAjax or g_scratchpad instead.","Correct."],
["GlideRecord does not exist in any form.","Incorrect: it is a server API."],
["It always returns all fields.","Incorrect: not the main issue."],
["It bypasses ACLs.","Incorrect."]
],0,"Prefer asynchronous GlideAjax or data from a display Business Rule.","high","rule"],
["6.4","An onCellEdit Client Script is used for which situation?",[
["Validating a value when a user edits a cell in a list.","Correct."],
["Running when a form loads.","Incorrect: onLoad."],
["Running when a form is submitted.","Incorrect: onSubmit."],
["Running when a field changes on a form.","Incorrect: onChange."]
],0,"onLoad, onChange, onSubmit and onCellEdit are the four classic types.","low","rule"]
]);

/* Mastery expansion 2026-12-13: original scenarios, linked official documentation; not live exam questions. */
const CSA_MASTERY_ROWS=[["1.1","Navigation metadata","Expose an existing table through an additional navigation entry without changing its schema.","Application module","Dictionary entry","ACL","Transform map","navigation"],["1.1","Table metadata","Inspect the definition of a table rather than its individual business records.","sys_db_object","sys_user","sys_choice","sys_update_set","dictionary"],["1.2","Shared capabilities","Offer employees a searchable set of troubleshooting instructions.","Knowledge Management","System Dictionary","Import Sets","Update Sets","knowledge"],["1.3","Environment separation","Validate a schema change before exposing live users to it.","Non-production instance","Production instance","Personal list view","Global search","csa"],["1.4","Navigation versus authorization","A user can find a module but cannot open its records. Which mechanism determines protected record access?","ACL","Favorites","History","Theme","acl"],["2.1","Plugin dependencies","Before activating a new plugin in production, what should be reviewed?","Dependencies and non-production test results","Personal list column order","Incident number sequence","Knowledge article rating","install"],["2.2","Reset personal columns","A user accidentally removes several columns from their own list. Restore the shared default without changing anyone else's view.","Reset to column defaults","Delete dictionary entries","Edit the default list layout","Create a new table","https://www.servicenow.com/docs/r/platform-user-interface/c_PersonalLists.html"],["2.2","Personalisation scope","One analyst wants a different set of columns while colleagues keep the existing layout.","Personalize list","Change table inheritance","Configure shared list layout","Change system property","https://www.servicenow.com/docs/r/platform-user-interface/c_PersonalLists.html"],["2.3","Form configuration privilege","A delegated user needs to configure the shared form layout in the classic interface. Which documented role is relevant?","personalize_form","itil only","approver_user","public","https://www.servicenow.com/docs/r/platform-administration/configure-form-layout.html"],["3.1","List breadcrumbs","Inspect the current query conditions applied to a classic list.","Filter breadcrumbs","Activity formatter","Dictionary override","Update set","https://www.servicenow.com/docs/r/platform-user-interface/c_UseLists.html"],["3.1","List controls","Choose an administrative configuration for how a related list behaves, rather than changing table schema.","List control","Transform map","Catalog variable","Knowledge base","https://www.servicenow.com/docs/r/platform-administration/list-administration/t_ConfigureListControls.html"],["3.2","Hierarchical list","Inspect related records directly in a list without opening the parent form, where this list feature is configured.","Hierarchical list","Record producer","Form template","UI policy","https://www.servicenow.com/docs/r/platform-user-interface/c_UseLists.html"],["3.3","Shared form layout","Expose an existing field in a shared form view without adding another database column.","Configure form layout","Create a dictionary field","Create a database view","Create a transform map","https://www.servicenow.com/docs/r/platform-administration/configure-form-layout.html"],["3.4","Data versus layout","A reusable set of field values is required when creating similar incidents.","Form template","Form view","List layout","Dictionary override","forms"],["3.5","Related-list presentation","Display associated records underneath a parent form rather than duplicating their attributes in its schema.","Related list","String field","Update set","System property","forms"],["3.6","Inherited task fields","Choose a way to share common fields across Incident, Problem and Change without defining the same fields independently.","Extend the Task table","Create unrelated tables with repeated fields","Create an order guide","Use a form template","https://www.servicenow.com/docs/r/platform-administration/table-administration-and-data-management/table-extension-and-classes.html"],["3.7","Guided boards","A board's lanes need to reflect the value of a task field such as state.","Guided board","Freeform board","Flexible board with custom lanes","Knowledge base","https://www.servicenow.com/docs/r/platform-user-interface/visual-task-boards/vtb-types.html"],["3.7","Flexible boards","A team wants cards sourced from a filtered task list but needs manually defined lanes.","Flexible board","Guided board with state lanes","Freeform board of personal tasks","Database view","https://www.servicenow.com/docs/r/platform-user-interface/visual-task-boards/vtb-types.html"],["3.7","Freeform boards","A personal planning board needs manually managed tasks rather than a filtered table-driven board.","Freeform board","Guided board","Flexible data-driven board","Form layout","https://www.servicenow.com/docs/r/platform-user-interface/visual-task-boards/vtb-elements.html"],["3.8","Aggregation","Show how many incidents exist in each priority group, not the sum of their priority numbers.","Count grouped by priority","Sum of priority","Average of sys_id","Form view","csa"],["3.9","Notification trigger","Send a notification in response to a platform event rather than treating the event itself as an email.","Event-driven notification","UI policy action","Dictionary override","Reference qualifier","csa"],["4.1","Knowledge container","Organise articles under a common publication and access configuration.","Knowledge base","Catalog item","Service request","Visual task board","knowledge"],["4.2","Record producer outcome","Employees need an accessible catalog form that directly creates an Incident task record.","Record producer","Order guide","Update set","Knowledge article","https://www.servicenow.com/docs/r/servicenow-platform/service-catalog/c_RecordProducer.html"],["4.2","Order guide outcome","Submit a single onboarding request containing several selected catalog items.","Order guide","Record producer","Dictionary override","Import set","https://www.servicenow.com/docs/r/servicenow-platform/service-catalog/c_ServiceCatalogOrderGuides.html"],["4.2","Catalog visibility boundary","Restrict availability of an item in the catalog, without assuming it secures every direct target-table access route.","Catalog user criteria","List sort order","Transform map","Form formatter","https://www.servicenow.com/docs/r/servicenow-platform/service-catalog/t_AppUserCritItemsCat.html"],["4.2","Fulfilment configuration","Define the approval and fulfilment sequence that follows ordering an item.","Workflow Studio flow","List personalization","Dictionary attribute","Schema map","https://www.servicenow.com/docs/r/servicenow-platform/service-catalog/request-fulfillment.html"],["4.3","Reusable workflow logic","Several flows need the same sequence of operations with explicit inputs and outputs, called without an independent trigger.","Subflow","Standalone record-triggered flow for every caller","UI policy","Update set","workflow"],["4.3","Data pills","Pass an earlier action's output to a later action's input within a flow.","Data pill","Dictionary override","Catalog category","ACL operation","workflow"],["4.4","Conversation branching","Collect a user's details through guided conversational steps and route the request based on their answers.","Virtual Agent topic","Knowledge base alone","List filter","System dictionary","csa"],["5.1","Dictionary entry","Inspect the maximum length and type of a particular table field.","sys_dictionary","sys_db_object alone","sys_user_group","sys_update_set","https://www.servicenow.com/docs/r/platform-administration/table-administration-and-data-management/r_DictionaryEntryForm.html"],["5.1","Schema map","Inspect parent/child table derivation and references visually.","Schema map","Visual Task Board","Service Catalog","Notification preview","https://www.servicenow.com/docs/r/platform-administration/table-administration-and-data-management/c_ViewTheSchemaMap.html"],["5.1","Inherited defaults","Give Incident a different default for a field inherited from Task while leaving Change and Task unaffected.","Dictionary override","Edit the parent dictionary entry","Change a personal list","Create a new unrelated field","https://www.servicenow.com/docs/r/platform-administration/table-administration-and-data-management/c_DictionaryOverrides.html"],["5.1","Reference field","Maintain a link from an incident to a user record rather than copying the user's name into an independent text field.","Reference field","String field containing display name","Choice field with user names","Form annotation","https://www.servicenow.com/docs/r/platform-administration/table-administration-and-data-management/table-relationships.html"],["5.1","Database view","Report across two related tables through a virtual join, without creating duplicate operational records.","Database view","Import set copying records","Form template","Update set","https://www.servicenow.com/docs/r/platform-administration/table-administration-and-data-management/table-relationships.html"],["5.2","Explicit grant after restriction","A matching Deny-Unless ACL passes. What additional decision is still needed?","An applicable Allow-If must grant access","No further authorization is required","A UI policy must hide the field","The user must favorite the module","https://www.servicenow.com/docs/r/platform-security/access-control/acl-denial-behavior.html"],["5.2","Deny precedence","A matching Deny-Unless rule fails although a matching Allow-If would pass. What is the result under the documented evaluation model?","Access denied","Access granted by Allow-If","Access determined by list layout","Access granted if record is active","https://www.servicenow.com/docs/r/platform-security/access-control/acl-denial-behavior.html"],["5.2","Field-level access","A user can read an Incident record but cannot read a protected field. What should be investigated?","Applicable field ACLs","Catalog order guides","Update set source","Form template values","acl"],["5.2","Operation-specific rules","A user must read a record but must not modify it. Which distinction is required?","Read versus write ACL operations","Personalization versus favorites","Import versus update set","Flow versus subflow","acl"],["5.2","Admin override configuration","An administrator is assessing whether administrators bypass a specific ACL. Which setting is directly relevant?","Admin overrides on the ACL","Form read-only checkbox","List filter role","Catalog availability","https://www.servicenow.com/docs/r/platform-security/access-control/t_CreateAnACLRule.html"],["5.3","Field mapping","A CSV heading external_id must populate the target table's employee identifier field.","Field map","Dictionary override","Reference qualifier","Update set","https://www.servicenow.com/docs/r/integrate-applications/system-import-sets/t_CreatingAFieldMap.html"],["5.3","Empty coalesce fields","Allow an empty source value to match an empty target value for one coalescing field, intentionally and after testing.","Coalesce empty fields","Copy empty fields only","Run business rules","Create an update set","https://www.servicenow.com/docs/r/integrate-applications/system-import-sets/t_CreatingAFieldMap.html"],["5.3","Empty key insert behavior","All coalesce fields are empty and the requirement is to create a new record rather than ignore the row or overwrite another record. Which transform setting addresses this?","Create new record on empty coalesce fields","Admin overrides","Reverse if false","Create a dictionary override","https://www.servicenow.com/docs/r/integrate-applications/system-import-sets/t_CreateATransformMap.html"],["5.3","Staging isolation","Inspect incoming records before mapping them into the operational target table.","Import set staging table","Target table only","Update set preview","Knowledge base","import"],["5.4","CI class hierarchy","Explore how Server inherits from Computer and Hardware in the CMDB.","Schema map","Catalog order guide","Visual task board","Notification template","https://www.servicenow.com/docs/r/platform-administration/table-administration-and-data-management/c_ViewTheSchemaMap.html"],["5.4","CI matching","Two discovery sources report the same server. Which mechanism helps determine if they describe the same CI?","IRE identification","Form template","Knowledge criteria","Update set preview","cmdb"],["5.5","Security finding remediation","A hardening recommendation may affect a business-critical integration. What is the best next step?","Assess impact and test remediation in a non-production instance","Enable immediately without review","Hide the finding through a UI policy","Change list columns","sec"],["5.6","Customer access governance","Which security responsibility remains with a customer using managed ServiceNow SaaS?","Configure appropriate access to customer data","Operate physical provider data centre hardware","Replace the provider's hypervisor","Manage the provider's physical network switches","csa"],["6.1","Client-only limitation","A field is read-only in a form but must also be protected against unauthorised API writes.","Server-enforced authorization such as write ACL","UI policy alone","Remove from favorites","Form section label","acl"],["6.1","Form versus list editing","A UI policy controls a field in a classic form. Users can still edit it via a list. Which layer is needed for authoritative security?","Server-side ACL","A second form layout","A catalog variable","A list tag","https://www.servicenow.com/docs/r/api-reference/business-rules-classic/c_BusinessRules.html"],["6.2","Before rule","Calculate a value on the current record as part of saving, without triggering a second update.","Before Business Rule","After rule with current.update()","Async rule","Display rule","rule"],["6.2","Async execution","Start non-critical server work after a record operation without requiring it to complete before the user regains control.","Async Business Rule","Before Business Rule","Display Business Rule","Client onLoad script","rule"],["6.2","Display scratchpad","Provide server-calculated information to client scripts when a form opens.","Display rule using g_scratchpad","Async rule","Transform map","Update set preview","rule"],["6.3","Preview conflicts","A retrieved update set contains a change that conflicts with target metadata. What should happen before committing?","Review and resolve the preview problem","Commit immediately","Change the source user's favorite","Import incident records","https://www.servicenow.com/docs/r/application-development/system-update-sets/t_PreviewARemoteUpdateSet.html"],["6.3","Batch preview","A retrieved update set belongs to a batch as a child. Which update set should be previewed?","Batch base","Child individually","Any unrelated update set","Default update set","https://www.servicenow.com/docs/r/application-development/system-update-sets/us-hier-preview.html"],["6.3","Batch commit","A batch of retrieved update sets has been reviewed. Which item is used to commit the batch?","Batch base","Each child separately","A transform map","A record producer","https://www.servicenow.com/docs/r/application-development/system-update-sets/us-hier-commit.html"],["6.4","Reusable server logic","Several server-side scripts need to call one reusable function.","Script Include","Form layout","UI policy action only","List control","rule"],["6.4","Client-server bridge","A client script needs server-side information from a client-callable Script Include.","GlideAjax","Update Set","Visual Task Board","Dictionary override","rule"]];
const CSA_MASTERY=CSA_MASTERY_ROWS.map(([task,title,scenario,correct,...rest])=>({task,title,scenario,correct,wrong:rest.slice(0,3),url:rest[3].startsWith('https:')?rest[3]:CSA_DOCS[rest[3]]||CSA_GUIDE_URL}));
CSA_MASTERY.forEach((r,i)=>{const id='mastery'+String(i+1).padStart(3,'0');CSA_QUESTIONS.push({id,c2:r.task,c3:null,m:0,q:r.scenario,o:[r.correct,...r.wrong],a:[0],e:'Choose '+r.correct+' for this requirement. Compare the mechanisms in the linked documentation.',x:['Correct: this directly addresses the stated requirement.',...r.wrong.map(w=>'Not the appropriate mechanism for this requirement: '+w+'.')],difficulty:'medium',u:r.url,provenance:{kind:'original',authoring:'ai-assisted',review:'source-linked; legacy content not fully audited'}})});

/* Applied mastery: original multi-step/multi-select scenarios. */
const CSA_ADVANCED_ROWS=[["5.2","A matching Deny-Unless ACL passes but no applicable Allow-If grants read. Which TWO statements are correct?",["Passing the restriction is not itself a grant","A read grant is still required","A visible module grants read","A field UI policy grants read"],[0,1],"A Deny-Unless restriction and an Allow-If grant serve different functions.","https://www.servicenow.com/docs/r/platform-security/access-control/acl-denial-behavior.html"],["5.2","A matching Deny-Unless rule fails for a user whose role satisfies an Allow-If rule. Which TWO conclusions follow?",["The matching restriction blocks the requested access","The positive rule cannot override the failed matching restriction","The user gains access through the positive rule","Removing the form field grants access"],[0,1],"Evaluate the restriction before the positive grant; a failed matching Deny-Unless prevents access.","https://www.servicenow.com/docs/r/platform-security/access-control/acl-denial-behavior.html"],["5.2","A user sees a record in a list but cannot see its protected salary field. Which TWO checks are appropriate?",["Inspect field-level ACL evaluation","Verify record-level read permissions separately","Replace field ACL with a reference qualifier","Grant the user a personal view containing the field"],[0,1],"Reading a record and reading a particular protected field are distinct authorization decisions.","acl"],["5.2","An integration user must read incident data but never modify it. Which TWO actions support least privilege?",["Review applicable read ACLs","Review applicable write ACLs","Make fields read-only in a single form and rely on that","Grant admin to ensure the integration succeeds"],[0,1],"Operation-specific server authorization controls access regardless of UI.","acl"],["5.3","A staging row contains employee ID E12 and country UK. Both are configured as coalesce fields. The target has E12/US and E13/UK. Assuming normal matching, what happens?",["A new record is inserted because neither row matches both keys","E12/US is updated because one key matches","E13/UK is updated because country matches","Both rows are updated"],[0],"Multiple coalesce fields form a combined match; one matching value is insufficient.","import"],["5.3","Two source rows have blank coalesce values. Which TWO settings should be reviewed before predicting behavior?",["Coalesce empty fields on the field map","Create new record on empty coalesce fields on the transform map","Admin overrides on an unrelated ACL","Reverse if false on an unrelated UI policy"],[0,1],"Blank-key matching and creation are separately configurable.","https://www.servicenow.com/docs/r/integrate-applications/system-import-sets/t_CreateATransformMap.html"],["5.3","A CSV import repeatedly creates duplicate employee records. Which TWO actions are most directly relevant?",["Choose a stable, unique source identifier","Configure a matching coalesce field and test the transform","Use the employee display name regardless of uniqueness","Create an update set for each row"],[0,1],"Coalesce relies on appropriate identifiers; test the actual matches before production.","https://www.servicenow.com/docs/r/integrate-applications/system-import-sets/t_CreatingAFieldMap.html"],["5.1","A shared Task field needs a different default only for Incident. Which TWO design decisions are correct?",["Define a dictionary override for Incident","Avoid changing the inherited parent default globally","Create a duplicate field on every Task child","Modify an individual's list layout to change the default"],[0,1],"Dictionary overrides permit child-specific changes to supported inherited settings.","https://www.servicenow.com/docs/r/platform-administration/table-administration-and-data-management/c_DictionaryOverrides.html"],["5.1","An analyst needs a report across Incident and a referenced user table. Which TWO concepts are relevant?",["Reference relationships connect records","Database views can provide virtual joins for reporting","A form layout copies user records to Incident","An update set provides a live data join"],[0,1],"References express relationships; database views can combine table data for reporting.","https://www.servicenow.com/docs/r/platform-administration/table-administration-and-data-management/table-relationships.html"],["4.2","Onboarding must order a laptop and headset, while a separate self-service form must create an incident. Which TWO mechanisms fit?",["Order guide for onboarding","Record producer for incident creation","Record producer for grouping ordered equipment","Order guide for direct incident creation"],[0,1],"Order guides bundle catalog items; record producers offer a way to create task records.","https://www.servicenow.com/docs/r/servicenow-platform/service-catalog/c_IntroductionToCatalogItems.html"],["4.2","A contractor is excluded from a catalog item. Which TWO statements should the administrator remember?",["Catalog criteria govern item availability within the catalog","Target-table access still requires its own appropriate security","Catalog exclusion automatically denies every direct API read of the target table","A hidden item replaces all applicable ACLs"],[0,1],"Catalog user criteria are not a universal target-table security mechanism.","https://www.servicenow.com/docs/r/servicenow-platform/service-catalog/t_AppUserCritItemsCat.html"],["4.3","A flow must reuse the same approval logic from several different parent flows. Which TWO design choices fit?",["Define a reusable subflow","Pass required data through defined inputs","Give every subflow an independent record trigger","Use list personalization to share approval logic"],[0,1],"Subflows can be invoked by other flows and receive inputs.","workflow"],["3.7","A team wants task records displayed on a board with lanes linked to State. Another team wants task records with arbitrary lanes. Which TWO types fit?",["Guided for state-linked lanes","Flexible for custom lanes on data-driven cards","Freeform for automatic state-linked lanes","Guided for arbitrary lanes unrelated to the chosen field"],[0,1],"Both guided and flexible boards can be data-driven, but guided lanes reflect a field.","https://www.servicenow.com/docs/r/platform-user-interface/visual-task-boards/vtb-types.html"],["3.3","An admin adds an existing field to the default form view. Which TWO statements are accurate?",["The existing field is presented in the selected form view","The action need not create a database column","A new dictionary field is always created","The change automatically bypasses read ACLs"],[0,1],"Form configuration presents fields; schema and access are separate.","https://www.servicenow.com/docs/r/platform-administration/configure-form-layout.html"],["2.2","An analyst personalizes a list and later restores the default. Which TWO statements are true?",["Personalization changes that user's columns","Reset to column defaults restores the default layout for that user","The original dictionary fields are deleted","The shared default is necessarily rewritten"],[0,1],"Personal list settings are separate from shared layout and schema.","https://www.servicenow.com/docs/r/platform-user-interface/c_PersonalLists.html"],["6.1","A UI policy makes a field mandatory on a form. A non-UI integration can still submit incomplete records. Which TWO distinctions matter?",["Form behavior does not necessarily enforce API writes","Server-side validation is needed for data integrity across write channels","Adding another identical UI policy guarantees API validation","Changing the list sort order fixes the integrity problem"],[0,1],"Client-side behavior and authoritative server-side validation are separate.","https://www.servicenow.com/docs/r/api-reference/business-rules-classic/c_BusinessRules.html"],["6.2","A script must set a calculated field before the current record is persisted and send non-critical work to a background process afterward. Which TWO timings fit?",["Before rule for the calculated field","Async rule for background work","Display rule to save the calculated value","Before rule for work that must run asynchronously after save"],[0,1],"Before rules modify the current record ahead of persistence; async rules run separately after the operation.","rule"],["6.2","An administrator proposes current.update() in a Business Rule triggered by record updates. Which TWO points should be considered?",["A second update can trigger recursive rules","A before rule can often set current fields without an explicit update","current.update() is necessary for all before-rule field changes","A display rule is the normal replacement for saving the record"],[0,1],"Avoid recursive updates; before rules can modify current in the normal save operation.","https://developer.servicenow.com/print_page.do?category=now-platform&identifier=business_rules_technical_best_practices&module=guide&release=zurich"],["6.3","A retrieved batch contains three child update sets. Which TWO actions follow the documented batch procedure?",["Preview the batch base","Commit the batch base after resolving preview problems","Preview each child separately","Commit each child separately"],[0,1],"Preview and commit operate on the batch base, not individual children.","https://www.servicenow.com/docs/r/application-development/system-update-sets/us-hier-commit.html"],["6.3","A team needs to migrate both form configuration and 50,000 operational records. Which TWO mechanisms should be considered separately?",["Update set for supported configuration changes","Import set and transform map for business data","Update set for all incident records by default","Form template as the general bulk import tool"],[0,1],"Configuration migration and business data import have different mechanisms.","https://www.servicenow.com/docs/r/application-development/system-update-sets/customizations-tracked-update-sets.html"],["6.4","A client script needs a value computed on the server only when a form is loaded. Which TWO relevant mechanisms can be used depending on design?",["Display Business Rule and g_scratchpad","GlideAjax with an appropriately configured Script Include","Update set preview","Visual Task Board lane"],[0,1],"A display rule can pass initial server context; GlideAjax supports explicit client-server calls.","rule"],["5.4","A CMDB receives records for the same physical server from two data sources. Which TWO decisions should be distinguished?",["Identification determines whether a CI matches","Reconciliation governs applicable source updates","A catalog variable determines CI identity","A UI policy replaces identification and reconciliation"],[0,1],"Identification and reconciliation have different responsibilities.","cmdb"]];
CSA_ADVANCED_ROWS.forEach(([task,q,o,a,e,doc],i)=>{CSA_QUESTIONS.push({id:'advanced'+String(i+1).padStart(3,'0'),c2:task,c3:null,m:a.length>1?a.length:0,q,o,a,e,x:o.map((x,j)=>a.includes(j)?'Correct for this scenario. '+e:'This is not supported by the stated requirement or platform mechanism.'),difficulty:'high',u:doc.startsWith('https:')?doc:CSA_DOCS[doc]||CSA_GUIDE_URL,provenance:{kind:'original',authoring:'ai-assisted'}})});

/* Additional hands-on tasks and decision tables, 2026-12-13. */
[["1.1","Navigation versus schema","In a PDI, inspect a module pointing to an existing list. Record its target table. Compare the module definition with the table definition; do not create or change baseline metadata.","Explain why changing navigation does not create a new table or grant access.","navigation"],["1.4","Favorites and history","Open three different modules, favorite one, revisit a second through History, and remove the favorite.","Identify which actions create shortcuts versus alter records.","navigation"],["2.1","Application activation review","Inspect Application Manager and a candidate plugin's dependencies and entitlement. Do not activate an unneeded plugin.","Document the dependency and testing checks needed before installation.","install"],["2.2","Personal columns","In your test user session, change visible list columns, reset them to defaults, and compare with a second test user.","Show that personal settings do not change another user's view or schema.","https://www.servicenow.com/docs/r/platform-user-interface/c_PersonalLists.html"],["3.1","Compound filters","Create four invented incident records representing every combination of two chosen field values. Compare AND and OR filter results.","Predict the count before executing each query.","https://www.servicenow.com/docs/r/platform-user-interface/c_UseLists.html"],["3.3","Form views","On a custom practice table, configure two form views that expose different existing fields.","Demonstrate that the same record and dictionary fields are shared.","https://www.servicenow.com/docs/r/platform-administration/configure-form-layout.html"],["3.4","Templates","On a safe test task form, create a template with preset values, apply it to a new record, and change one value before saving.","Verify which values are stored and distinguish templates from layouts.","forms"],["3.5","Related lists","Inspect an existing related list on a test record. Identify the parent and related table; compare the relationship with a reference field.","Explain why adding a related list does not copy the child records.","forms"],["3.6","Assignment","Create a test group and two test users. Assign a test task to the group, then to an individual.","Explain the difference between group ownership and individual assignment.","dictionary"],["3.7","Three board types","Create freeform, flexible and guided test boards where available. On the guided board, move a test task between field-driven lanes and inspect the record.","Compare card sources, lane behavior and record changes.","https://www.servicenow.com/docs/r/platform-user-interface/visual-task-boards/vtb-types.html"],["3.8","Aggregation","Create six safe test incidents with known priorities and build a count grouped by priority in the available reporting experience.","Compare the resulting counts with your manually calculated expectations.","csa"],["3.9","Notification conditions","In a PDI, inspect or configure a test-only notification with safe recipients. Preview conditions and content without sending external email.","Explain the trigger, recipient selection and template separately.","csa"],["4.1","Publication and eligibility","Use an isolated test knowledge base. Compare a draft with a published article and test eligibility using two restricted users.","Record whether each can read and contribute; explain the observed rules.","knowledge"],["4.2","Order guide versus producer","Create safe test catalog items and an order guide, then compare with an incident record producer in the PDI.","Inspect created records and distinguish REQ/RITM from the target task record.","https://www.servicenow.com/docs/r/servicenow-platform/service-catalog/c_IntroductionToCatalogItems.html"],["5.1","Dictionary overrides","Create a custom parent and child practice table with an inherited field; set a supported override on the child.","Confirm the parent and child defaults differ on new records.","https://www.servicenow.com/docs/r/platform-administration/table-administration-and-data-management/c_DictionaryOverrides.html"],["5.1","Schema map","Open the schema map for a suitable test table or inspect the Server class hierarchy without editing it.","Identify a parent, child and reference relationship.","https://www.servicenow.com/docs/r/platform-administration/table-administration-and-data-management/c_ViewTheSchemaMap.html"],["5.2","ACL negative test","On a custom practice table, configure safe test-only access restrictions. Impersonate a restricted non-admin user and compare table read, field read and write.","Record expected versus observed access; restore the test configuration afterward.","acl"],["5.3","Composite matching","Import a tiny fabricated CSV into a custom test table with employee ID and country as matching keys. Repeat using a changed country and then a matching pair.","Predict inserts and updates before each transform; inspect logs and target rows.","import"],["6.2","Rule timing","Use a custom test table to compare a before rule that sets a value and an async rule that performs harmless logging.","Check the stored value and distinguish immediate persistence from eventual background processing.","rule"],["6.4","Client and server context","On a custom practice form, use a simple onChange client script to alter a display behavior and a before rule to set a stored field. Test through supported channels.","Explain why the client-side action is not a server-side authorization control.","https://www.servicenow.com/docs/r/api-reference/business-rules-classic/c_BusinessRules.html"]].forEach(([task,title,steps,success,doc],i)=>CSA_GUIDES[1].chapters.push({id:'mastery-lab-'+(i+1),title:'Lab '+(11+i)+' · '+title,html:'<p><strong>Objective '+task+'</strong></p><p>'+steps+'</p><h3>Success criteria</h3><p>'+success+'</p><p><a href="'+(doc.startsWith('https:')?doc:CSA_DOCS[doc]||CSA_GUIDE_URL)+'" target="_blank" rel="noopener">Official reference ↗</a></p>'}));
[["boardchoice","Board type selection",["Requirement","Choose","Why"],[["Personal tasks and manual lanes","Freeform","Not driven by a filtered task list"],["Filtered task cards with custom lanes","Flexible","Data-driven cards and flexible lanes"],["Task field controls lanes","Guided","Lane reflects selected field"]],"https://www.servicenow.com/docs/r/platform-user-interface/visual-task-boards/vtb-types.html"],["keycases","Coalesce matching cases",["Source versus target","Typical result","Check"],[["All configured keys match","Update","Verify target match uniqueness"],["Only one of two keys matches","Insert","Combined match required"],["Blank key","Configuration-dependent","Review empty-key options"]],"https://www.servicenow.com/docs/r/integrate-applications/system-import-sets/t_CreateATransformMap.html"],["aclgrant","Restriction and positive grant",["Matching restriction","Applicable positive grant","Modeled result"],[["Fails","Passes","Deny"],["Passes","Absent","Deny"],["Passes","Passes","Allow, subject to other applicable checks"]],"https://www.servicenow.com/docs/r/platform-security/access-control/acl-denial-behavior.html"],["dictionaryscope","Schema changes and scope",["Need","Choose","Avoid"],[["Child-specific inherited default","Dictionary override","Editing parent default globally"],["Inspect field type","Dictionary entry","Personal list settings"],["Inspect tables and relationships","Schema map","Form template"]],"https://www.servicenow.com/docs/r/platform-administration/table-administration-and-data-management/c_DictionaryOverrides.html"],["catalogchoice","Catalog outcomes",["Goal","Mechanism","Result"],[["Request one service","Catalog item","Fulfillment process"],["Request multiple related items","Order guide","Grouped request items"],["Create a task record directly","Record producer","Target task record"]],"https://www.servicenow.com/docs/r/servicenow-platform/service-catalog/c_IntroductionToCatalogItems.html"],["batchtransport","Update set batch decisions",["Situation","Action","Reason"],[["Retrieved batch","Preview base","Children are not separately previewed"],["Conflict in preview","Review and resolve","Detect deployment problems"],["Ready batch","Commit base","Children are not separately committed"]],"https://www.servicenow.com/docs/r/application-development/system-update-sets/us-hier-commit.html"],["rulecontexts","Script context choices",["Requirement","Mechanism","Context"],[["Modify current before persistence","Before rule","Server"],["Background processing","Async rule","Server"],["Provide data at form opening","Display rule + scratchpad","Server to client"],["Reusable server function","Script Include","Server"],["Client request for server information","GlideAjax","Client-server bridge"]],"rule"],["listcontrols","List and form changes",["Goal","Mechanism","Scope"],[["Personal columns","Personalize list","User"],["Shared form field placement","Form layout","Selected view"],["Field type and length","Dictionary","Schema"],["Access restriction","ACL","Authorization"]],"https://www.servicenow.com/docs/r/platform-user-interface/c_PersonalLists.html"]].forEach(([id,title,head,rows,doc])=>CSA_CHEATS.push({id:'mastery-'+id,title,intro:'Illustrative decision table. Validate release-specific configuration.',head,rows,links:[['Official reference',doc.startsWith('https:')?doc:CSA_DOCS[doc]||CSA_GUIDE_URL]]}));

/* December mastery audit: focused original explanations tied to inspected primary documentation. */
const CSA_VERIFIED_REFS={"acl":"https://www.servicenow.com/docs/r/platform-security/access-control/exploring-access-control-list.html","acltypes":"https://www.servicenow.com/docs/r/platform-security/access-control/acl-rule-types.html","roles":"https://www.servicenow.com/docs/r/platform-security/granular-admin-roles.html","knowledge":"https://www.servicenow.com/docs/r/servicenow-platform/knowledge-management/t_SelectUCArticle.html","knowledgebase":"https://www.servicenow.com/docs/r/servicenow-platform/knowledge-management/t_SelectUserCriteria.html","flow":"https://www.servicenow.com/docs/r/build-workflows/workflow-studio/flow-triggers.html","pills":"https://www.servicenow.com/docs/r/build-workflows/workflow-studio/data-population.html","execution":"https://www.servicenow.com/docs/r/build-workflows/workflow-studio/flow-execution-details.html","reference":"https://www.servicenow.com/docs/r/platform-administration/c_ReferenceField.html","refkey":"https://www.servicenow.com/docs/r/platform-administration/t_DefineTheReferenceKey.html","qualifier":"https://www.servicenow.com/docs/r/platform-administration/c_ReferenceQualifiers.html","dict":"https://www.servicenow.com/docs/r/platform-administration/table-administration-and-data-management/r_DictionaryEntryForm.html","override":"https://www.servicenow.com/docs/r/platform-administration/table-administration-and-data-management/t_DefineADictionaryOverride.html","filters":"https://www.servicenow.com/docs/r/platform-user-interface/c_UsingORConditions.html","breadcrumbs":"https://www.servicenow.com/docs/r/platform-user-interface/c_UsingFiltersAndBreadcrumbs.html","operators":"https://www.servicenow.com/docs/r/platform-user-interface/r_OpAvailableFiltersQueries.html","quick":"https://www.servicenow.com/docs/r/platform-user-interface/c_QuickFilters.html","dynamic":"https://www.servicenow.com/docs/r/platform-user-interface/t_DynamicFilterOptions.html","catalog":"https://www.servicenow.com/docs/r/servicenow-platform/service-catalog/t_CreateAVariableForACatalogItem.html","sets":"https://www.servicenow.com/docs/r/servicenow-platform/service-catalog/c_ServiceCatalogVariableSets.html","cascade":"https://www.servicenow.com/docs/r/servicenow-platform/service-catalog/t_CreateAVariableSet.html","notify":"https://www.servicenow.com/docs/r/platform-administration/t_CreateANotification.html","fieldmap":"https://www.servicenow.com/docs/r/integrate-applications/system-import-sets/t_CreatingAFieldMap.html","transform":"https://www.servicenow.com/docs/r/integrate-applications/system-import-sets/t_CreateATransformMap.html","coalesce":"https://www.servicenow.com/docs/r/integrate-applications/system-import-sets/c_ImportSetCoalesce.html","ire":"https://www.servicenow.com/docs/r/zurich/servicenow-platform/configuration-management-database-cmdb/c_CompsandProcessIDandReconcil.html","irules":"https://www.servicenow.com/docs/r/servicenow-platform/configuration-management-database-cmdb/configuring-ire.html","client":"https://www.servicenow.com/docs/r/api-reference/scripts/client-scripts.html","clientportal":"https://www.servicenow.com/docs/r/platform-user-interface/service-portal/client-script-reference.html","policy":"https://www.servicenow.com/docs/r/yokohama/platform-administration/c_DataPolicy.html","updates":"https://www.servicenow.com/docs/r/application-development/system-update-sets/customizations-tracked-update-sets.html","updateflow":"https://www.servicenow.com/docs/r/application-development/system-update-sets/exploring-system-update-sets.html","delegated":"https://www.servicenow.com/docs/r/application-development/delegated-development-and-deployment/developer-permissions.html"};
const CSA_VERIFIED_CONCEPTS=[["5.2","Applies-to filter","ACL","Determines whether a record falls within the ACL's scope of evaluation.","Unlike the data condition, which tests a rule that already applies.","acl"],["5.2","Data condition","ACL","A record-based condition that must be satisfied within an applicable access rule.","Not the same as determining whether the rule applies.","acl"],["5.2","Same-point Allow-If rules","ACL","At an identical evaluation point, a qualifying positive rule can grant access despite another positive rule failing.","This does not override a failed matching Deny-Unless or other required security layers.","acl"],["5.2","Table wildcard ACL","ACL","A general table rule used when relevant in the matching order.","A table wildcard is not the same as a field wildcard.","acl"],["5.2","Field wildcard ACL","ACL","A general rule covering fields on a table when evaluated at the relevant matching level.","Still distinguish table access from protected field access.","acl"],["5.2","create operation","ACL","Authorization to insert records on a protected table.","Not a grant to modify existing records.","acltypes"],["5.2","write operation","ACL","Authorization for modifications to existing records or protected fields.","Separate from reading records.","acltypes"],["5.2","delete operation","ACL","Authorization to remove records.","A write permission alone is not a delete permission.","acltypes"],["5.2","read operation","ACL","Authorization to retrieve protected records or values.","Does not automatically grant write.","acltypes"],["5.2","update_set_admin","Security","Granular administrative role for managing update sets.","Prefer a role matched to the task rather than broad administrator access.","roles"],["5.2","source_control_admin","Security","Granular administrative role for source-control functionality.","Distinct from update-set administration.","roles"],["4.1","Article-level user criteria","Knowledge","Eligibility rules attached to individual knowledge articles.","Must be considered alongside base-level access and contributor exceptions.","knowledge"],["4.1","glide.knowman.apply_article_read_criteria","Knowledge","Property affecting whether article read criteria can restrict base contributors.","Default contributor access can otherwise supersede article read restrictions.","knowledge"],["4.1","User criteria diagnostics","Knowledge","Tool for investigating why a specified user has or lacks knowledge access.","Test actual eligibility rather than inferring it only from group membership.","knowledgebase"],["4.3","Record trigger","Automation","Starts an automation in response to configured record events and criteria.","Not a scheduled trigger.","flow"],["4.3","Scheduled trigger","Automation","Starts a flow based on configured time scheduling.","Does not require an individual record change.","flow"],["4.3","Changed Fields data pill","Automation","Collection identifying field changes for supported update trigger types.","Not available for every kind of flow trigger.","flow"],["4.3","Flow execution details","Automation","Runtime information used to diagnose a flow's steps and data.","A flow definition is not an execution history.","execution"],["4.3","Action output","Automation","A value produced by a completed workflow operation.","Use the output in a downstream step through its corresponding pill.","pills"],["4.3","Subflow input","Automation","Data supplied by the calling process to reusable flow logic.","Different from an independent trigger.","execution"],["5.1","Reference key","Data model","An alternative unique key that can be configured for a reference instead of its usual sys_id.","Do not assume every custom reference stores the default identifier.","refkey"],["5.1","Dynamic reference qualifier","Data model","A reusable dynamic filter used to constrain eligible referenced records.","Selection filtering is not server authorization.","qualifier"],["5.1","Simple reference qualifier","Data model","Condition-based restriction on available reference choices.","Different from a field read ACL.","qualifier"],["5.1","Advanced reference qualifier","Data model","A scripted or expression-based mechanism for determining reference options.","Use appropriate security controls independently.","qualifier"],["5.1","Display field","Data model","The field whose value is presented when identifying a referenced record to users.","Normally different from the stored record identifier.","reference"],["5.1","Override reference qualifier","Data model","Child-table-specific modification of a reference field's selection criteria.","Does not require changing the parent field globally.","override"],["5.1","Dictionary default value","Data model","Initial value configured for a field when a record is created.","Not a requirement that existing records be updated.","dict"],["3.1","Dependent OR","Lists","Alternatives grouped within the condition structure.","Do not confuse with separate top-level query groups.","filters"],["3.1","Top-level OR","Lists","Combines result sets from distinct groups of filter conditions.","Read grouping carefully before predicting results.","filters"],["3.1","Encoded query","Lists","Compact textual form of query conditions.","A query limits results but does not create permissions.","breadcrumbs"],["3.1","New query separator (^NQ)","Lists","Encoded query operator introducing an alternative top-level query group.","Not the same as adding a simple dependent alternative.","operators"],["3.1","Show Matching","Lists","Quick list action to filter for the selected field value.","Does not change the underlying record.","quick"],["3.1","Filter Out","Lists","Quick action excluding rows according to the selected field value.","Compare how empty values are handled with manually constructed filters.","quick"],["3.1","Dynamic filter option","Lists","Reusable calculated condition for supported reference filters.","The result can depend on context, such as the current user.","dynamic"],["4.2","Catalog variable read roles","Catalog","Settings limiting who may view a catalog variable.","Different from item availability or ACLs on target records.","catalog"],["4.2","Catalog variable help text","Catalog","Guidance shown to users for a particular catalog input in supported experiences.","Not the variable's stored answer.","catalog"],["4.2","Single-row variable set","Catalog","Reusable collection of inputs for a single grouping.","Different from repeated rows in a multi-row set.","sets"],["4.2","Cascade variables","Catalog","An order-guide setting for passing shared variable information to included items.","Check the guide and included item configuration.","cascade"],["3.9","Event parameter recipient","Notifications","Configured event parameter can convey recipient information to a notification.","An event does not itself send an email.","notify"],["3.9","Notification weight","Notifications","Priority setting considered when suppressing eligible duplicate notifications.","Not the priority of the underlying incident.","notify"],["3.9","Notification subscription","Notifications","User preference mechanism for eligible subscribable messages.","Subscription availability and delivery channels depend on configuration.","notify"],["5.3","Field map","Import","Mapping from source input to a particular destination field.","A transform map groups the overall conversion.","fieldmap"],["5.3","Reference value field","Import","Target reference-table field used to identify the intended referenced record during transformation.","Matching a human-readable name is not necessarily unique.","fieldmap"],["5.3","Coalesce empty fields","Import","Field-map option controlling whether empty values can participate in matching.","Different from the transform option to create a record when all matching fields are blank.","fieldmap"],["5.3","Create new record on empty coalesce fields","Import","Transform option controlling insertion when all coalescing inputs are empty.","Other empty matching settings must also be considered.","transform"],["5.3","Transform script","Import","Custom transformation logic that complements field mappings.","Can change the usual mapping outcome.","transform"],["5.3","Update-only import","Import","Transform configuration plus logic to skip unmatched rows instead of inserting them.","Coalesce alone normally permits new rows.","coalesce"],["5.4","Identification rule","CMDB","Defines how incoming CI data is matched to a known configuration item.","Separate from deciding which source may modify an attribute.","ire"],["5.4","Reconciliation rule","CMDB","Controls how source updates are accepted for CI attributes.","Does not define identity by itself.","ire"],["5.4","IRE data source rule","CMDB","Controls source-specific insertion behavior for the applicable classes.","Separate from reconciliation and identification.","irules"],["5.4","Dependent relationship rule","CMDB","Defines relationships relevant to dependent CI identification.","A dependent CI may require context from another item.","irules"],["6.4","onLoad","Scripting","Browser script invoked when the form loads.","Not a general server update trigger.","client"],["6.4","onChange","Scripting","Browser script responding to a configured field value change.","Not a rule on every field without configuration.","client"],["6.4","onSubmit","Scripting","Client script that runs during form submission and can reject submission.","Does not secure writes from every channel.","client"],["6.4","onCellEdit","Scripting","Client script associated with list-cell editing.","Different from form-only events.","client"],["6.4","Client script UI type","Scripting","Configuration controlling intended interface support.","Do not assume all classic APIs work in every experience.","clientportal"],["6.1","Use as UI Policy on client","Policies","Data policy option to also apply its behavior in the browser.","Server-side policy remains distinct from the client presentation.","policy"],["6.1","Data policy import applicability","Policies","Data policies can enforce constraints on imported records subject to configuration.","Verify import options rather than relying on a browser rule.","policy"],["6.3","Customer update (sys_update_xml)","Deployment","Record representing captured customization information in an update set.","Different from a migrated operational task.","updates"],["6.3","Update version (sys_update_version)","Deployment","Record used for version history of captured configuration.","Not identical to the update-set container.","updates"],["6.3","Choice-list special handling","Deployment","Choice changes can be tracked as separate updates, including child-table choices.","Avoid assuming choices on the parent are necessarily replaced.","updates"],["6.3","Untracked table removal","Deployment","Removing a table is not automatically transported as an ordinary tracked dictionary change.","Plan and validate destructive schema changes separately.","updates"],["6.3","Cross-release transport risk","Deployment","Moving changes from a newer to an older release can introduce incompatibilities.","Align platform and application versions before migration.","updateflow"],["6.3","Delegated development","Deployment","Permission model enabling assigned developers to perform defined tasks without unrestricted admin access.","Specific capabilities must be granted.","delegated"]];
CSA_VERIFIED_CONCEPTS.forEach(([task,k,c,d,t,ref])=>{if(!CSA_GLOSSARY.some(g=>g.k.toLowerCase()===k.toLowerCase()))CSA_GLOSSARY.push({k,c,d,t,u:CSA_VERIFIED_REFS[ref],s:[k]});const topic=CSA_BLUEPRINTS.csa.domains.flatMap(d=>d.tasks).find(x=>x.id===task);if(topic)topic.know.push(k+': '+d+' '+t);});
/* Correct legacy question 052 in place without invalidating its progress ID. */
{const q=CSA_QUESTIONS.find(q=>q.id==='csa052');if(q){q.q='A normal reader (not a knowledge base contributor or privileged knowledge administrator) is granted base read access but matches a Cannot Read article criterion. Assuming standard article criteria apply, what is expected?';q.e='The matching article restriction can deny this reader. Base contributors have a documented exception unless article read criteria are configured to override contributor access.';q.u=CSA_VERIFIED_REFS.knowledge;}}
{const t=CSA_BLUEPRINTS.csa.domains[3].tasks[0];t.know.push('Important exception: base contributors ordinarily retain article read access despite article Cannot Read; the glide.knowman.apply_article_read_criteria property can change this behavior. See official article-level user criteria documentation.');}
CSA_GUIDES[0].chapters=csaBlueprintChapters();

/* Targeted source-reviewed scenario checks, December 2026. */
const CSA_REVIEW_SCENARIOS=[["5.2","A read ACL applies only to active incidents. Within those active incidents, its condition requires assignment to the current user's group. Which field controls the first decision?","Applies-to filter","Data condition","Role requirement","Form view","The applicability filter selects records for rule evaluation; the condition then tests authorization.","acl"],["5.2","Two matching Allow-If field ACLs at the same evaluation point have different role requirements. One passes and the other fails; all other required checks pass. What is the modeled result?","The positive grant can succeed","Both positive rules must pass","The field is denied because any failure wins","The result depends on list column order","Positive rules at the same evaluation point are alternatives, subject to other required checks.","acl"],["5.2","A user can insert records but cannot modify existing records. Which permission is most relevant to the failure?","write","create","read","delete","Insert and update are distinct ACL operations.","acltypes"],["5.2","A team wants to give an operator update-set administration without unrestricted system administration. Which granular role fits?","update_set_admin","source_control_admin","public","security_admin","Select the role whose delegated capability matches the operational requirement.","roles"],["4.1","A knowledge base contributor matches an article's Cannot Read criterion. The instance has the standard contributor exception enabled. What is expected?","Contributor can still read the article","Cannot Read always denies every contributor","Article is automatically retired","Contributor loses group membership","The documented contributor exception is important; an instance property can change the behavior.","knowledge"],["4.1","An administrator needs to allow article-level Can Read and Cannot Read criteria to restrict knowledge base contributors. Which property is relevant?","glide.knowman.apply_article_read_criteria","glide.ui.theme","glide.servlet.uri","glide.sys.date_format","This property controls the contributor exception to article eligibility.","knowledge"],["4.1","Two users with similar roles have different knowledge access. Which tool can investigate a specific user's eligibility?","User criteria diagnostics","Update set preview","Transform map history","Visual task board","Diagnostics evaluates actual user-criteria access, rather than guessing from role labels.","knowledgebase"],["4.3","A flow runs when an incident is updated. Which trigger output can be used to loop through changed fields when the selected trigger supports it?","Changed Fields data pill","Catalog variable set","Update set XML","Reference qualifier","The supported update trigger provides field-change information for subsequent logic.","flow"],["4.3","A flow action fails although its input looked correct at design time. Where should the developer investigate actual runtime inputs and outputs?","Flow execution details","Form layout","Dictionary override","Catalog category","Inspect actual execution rather than only the static flow definition.","execution"],["4.3","A step returns a newly generated record ID. When does its output data pill become populated?","When the producing step finishes","As soon as the flow is designed","Only when an update set is committed","Before the trigger fires","Runtime values are produced by the executed action, flow logic or subflow.","pills"],["5.1","A normal reference field shows a user's name. The user changes their name but the linked incident should still point to the same user. What makes this possible?","Stored reference identifier is independent of display name","The name is always the stored primary key","Every incident copies the full user record","A list filter automatically rewrites the field","References normally store sys_id while displaying a readable field.","reference"],["5.1","A custom reference is explicitly configured to store an alternate unique field. Which setting enables this?","Reference key","Reference qualifier","Display field","Form template","The reference key changes the stored identifier; a display field changes presentation.","refkey"],["5.1","A child table needs its inherited caller reference to offer a narrower selection than the parent. Which mechanism is appropriate?","Dictionary override of reference qualifier","Rename the parent table","Delete the reference field","Personalize list columns","Override the inherited behavior on the child without changing all parent records.","override"],["5.1","An administrator constrains selectable users through a reference qualifier but discovers a direct API can retrieve other users. What boundary was missing?","Appropriate server-side ACLs","Another visual filter","A second reference qualifier on the same form","A new display label","Reference selection filtering is not authorization.","qualifier"],["3.1","Return every active incident where impact is high OR medium. Which grouping is appropriate?","Active AND (high OR medium)","(Active AND high) OR medium","Active OR high OR medium","Active AND high AND medium","A dependent alternative within the active condition avoids including inactive medium incidents.","filters"],["3.1","An administrator wants to combine two independent groups of filter criteria into one encoded query. Which separator represents a new top-level query?","^NQ","^OR only","/","::","The new-query operator introduces an alternative query group.","operators"],["3.1","A user right-clicks a list value and chooses Show Matching. What changes?","The result filter","The source record's stored value","The underlying table definition","The user's write ACL","Quick filters change the visible result set, not data.","quick"],["3.1","A saved condition must calculate a reference-based result dynamically rather than using a fixed user ID. Which reusable mechanism supports this?","Dynamic filter option","Form section","Update set batch","Knowledge category","Dynamic filter options can evaluate context-dependent logic for supported reference filters.","dynamic"],["4.2","A form for an equipment request needs reusable shipping inputs shared with several other catalog items. Which configuration minimizes duplication?","Single-row variable set","Separate target table per item","Dictionary override on Task","New ACL for every input","Variable sets let multiple items reuse input definitions.","sets"],["4.2","A request must gather a variable number of employee rows, each containing department and manager. What fits?","Multi-row variable set","Single checkbox variable","Notification template","Form view","A multi-row set captures repeated rows with the same columns.","sets"],["4.2","An onboarding order guide should pass shared employee details into included catalog items. Which setting is relevant?","Cascade variables","Coalesce empty fields","Reverse if false","Admin overrides","Variable cascading is an order-guide feature; included item configuration also matters.","cascade"],["3.9","An event producer passes the intended notification recipient in parameter 1. What must the notification be configured to recognize?","Event parm 1 contains recipient","Send to event creator only","Weight equals 1","The event name is an email address","Event recipient parameters are used only with the appropriate notification configuration.","notify"],["3.9","Two eligible notifications target the same recipients and table. Which setting can affect duplicate notification handling?","Notification weight","Incident impact","Catalog variable order","Role inheritance","Notification weight participates in duplicate suppression rather than measuring incident severity.","notify"],["5.3","A source contains a department code for a target reference field, not a sys_id. Which mapping detail helps resolve the reference?","Reference value field on the mapping","Target display label only","Notification weight","Update set version","The matching field in the reference table lets the transform resolve the referenced record.","fieldmap"],["5.3","A daily import should update only previously known employees and discard unmatched rows. What is needed?","Coalesce plus logic to skip unmatched inserts","Coalesce alone always skips unmatched rows","Turn off all field maps","Make the target field hidden","Default coalesce can insert non-matches; update-only behavior requires additional configuration or scripting.","coalesce"],["5.3","All configured coalescing input fields are blank. Which transform-level option directly affects whether a new record is created?","Create new record on empty coalesce fields","Use as UI Policy on client","Reference key","Run notification on update","Review this alongside field-level empty matching settings.","transform"],["5.4","An external source is not allowed to create CIs of a particular class. Which kind of IRE rule is relevant?","IRE data source rule","Reference qualifier on incident caller","Business Rule timing option","Catalog availability criterion","Data source rules constrain source-specific CI insertion behavior.","irules"],["5.4","A dependent CI is identified with context from another CI. Which IRE configuration expresses the relationship context?","Dependent relationship rule","Notification subscription","List column personalization","Catalog variable help text","Dependent relationship rules establish context for identification.","irules"],["6.4","A user edits a cell directly in a list rather than opening a form. Which client script event is specifically designed for that action?","onCellEdit","onLoad","onSubmit","Display Business Rule","List cell editing has its own client event.","client"],["6.4","A client-side validation should reject a form submission. Which technique directly supports this in a classic client script?","Return false from onSubmit","Return false from onLoad only","Call current.update()","Add a display field","onSubmit can prevent form submission but is not a universal server security control.","client"],["6.4","A script must change form behavior when Priority changes, while other fields are irrelevant. Which event fits?","onChange for Priority","onCellEdit only","Async Business Rule","onSubmit only","onChange listens to the configured field on the form.","client"],["6.1","A data policy must additionally enforce its rules interactively in a supported browser form. Which option is relevant?","Use as UI Policy on client","Run as admin","Create new record on empty coalesce fields","Reference key","Data policies may also be applied client-side through their designated setting.","policy"],["6.3","A source administrator deletes a table and expects the corresponding table to disappear automatically when an update set is committed. What should be planned?","Separate controlled removal on target","No action; all removals are captured","A list filter to hide the table","A transform map with coalesce","Table removals are not tracked as ordinary update-set changes.","updates"],["6.3","A developer adds a choice to a child table's inherited field. Which outcome is normally expected when the captured choice change is applied?","The child choice is added without replacing the parent's choices","The parent always loses all its choices","All child choices become parent choices","Choice changes cannot be captured","Choice updates receive separate tracking, including child-specific options.","updates"],["6.3","A team wants to move an update set from a newer instance release to an older instance. What is the appropriate approach?","Avoid the downgrade path; align versions and test compatibility","Assume XML guarantees compatibility","Delete preview warnings","Commit before preview","The official workflow guidance warns against newer-to-older migration.","updateflow"],["6.3","A developer needs scripting privileges for a scoped application but should not receive full administrative access. What mechanism supports this?","Delegated development permissions","Grant admin globally","A personal form view","Catalog variable visibility","Grant specific capabilities for the relevant application rather than broad access.","delegated"]];
CSA_REVIEW_SCENARIOS.forEach(([c2,q,correct,w1,w2,w3,e,ref],i)=>CSA_QUESTIONS.push({id:'review'+String(i+1).padStart(3,'0'),c2,c3:null,m:0,q,o:[correct,w1,w2,w3],a:[0],e,x:[e,'Incorrect: this does not meet the stated requirement.','Incorrect: this confuses a separate mechanism or outcome.','Incorrect: this does not satisfy the scenario.'],difficulty:'high',u:CSA_VERIFIED_REFS[ref],provenance:{kind:'original',authoring:'ai-assisted',review:'targeted primary-source review'}}));

/* Underrepresented-objective expansion. Source references inspected 2026-12-13. */
const CSA_FOCUS_SOURCES={"clone":"https://www.servicenow.com/docs/r/platform-administration/exploring-instance-clone.html","preserve":"https://www.servicenow.com/docs/r/platform-administration/data-preservation.html","profile":"https://www.servicenow.com/docs/r/platform-administration/clone-configurations-tab.html","exclude":"https://www.servicenow.com/docs/r/platform-administration/clone-options.html","install":"https://www.servicenow.com/docs/r/platform-administration/application-manager/installing-applications-in-application-manager.html","plugin":"https://www.servicenow.com/docs/r/platform-administration/c_ServiceNowPlugins.html","details":"https://www.servicenow.com/docs/r/platform-administration/application-manager/app-details-app-mgr.html","demo":"https://www.servicenow.com/docs/r/platform-administration/t_InstallApplications.html","module":"https://www.servicenow.com/docs/r/platform-administration/t_CreateAModuleForATemplate.html","menu":"https://www.servicenow.com/docs/r/platform-user-interface/c_FormContextMenu.html","header":"https://www.servicenow.com/docs/r/platform-user-interface/form-header-by-version.html","form":"https://www.servicenow.com/docs/r/platform-administration/configure-form-layout.html","views":"https://www.servicenow.com/docs/r/platform-user-interface/t_CreateAViewRule.html","template":"https://www.servicenow.com/docs/r/platform-administration/c_Templates.html","edit":"https://www.servicenow.com/docs/r/platform-user-interface/t_EditingInForms.html","analytics":"https://www.servicenow.com/docs/r/now-intelligence/analytics-center.html","visual":"https://www.servicenow.com/docs/r/now-intelligence/analytics-center-data-visualizations.html","filter":"https://www.servicenow.com/docs/r/now-intelligence/par-workspace.html","breakdown":"https://www.servicenow.com/docs/r/now-intelligence/performance-analytics/c_SpecialDashboards.html","va":"https://www.servicenow.com/docs/r/conversational-interfaces/virtual-agent/va-conversation-settings.html","setup":"https://www.servicenow.com/docs/r/conversational-interfaces/virtual-agent/working-setup-topics.html","search":"https://www.servicenow.com/docs/r/conversational-interfaces/virtual-agent/va-ai-search.html","hardening":"https://www.servicenow.com/docs/r/platform-security/security-center/sc-hardening.html","impact":"https://www.servicenow.com/docs/r/platform-security/security-center/hardening-settings-overview.html","security":"https://www.servicenow.com/docs/r/platform-security/security-center/homepage.html","shared":"https://www.servicenow.com/docs/r/platform-security/security-center/best-practices.html"};
const CSA_FOCUS_ROWS=[["1.1","Template-opening module","A navigation entry should open a new form with a specific reusable template applied. Which mechanism supports this?","A module configured with the appropriate template URL argument","An ACL granting read","A transform map field mapping","A clone preserver","The module opens the desired interface; an ACL grants permissions, a transform maps data, and a preserver retains target clone data.","module"],["1.3","Instance clone","A team needs a refresh of a test environment from a production source. Which platform operation fits?","Instance clone","Form template","Update set containing one UI policy","Visual Task Board","Cloning refreshes instance data/configuration; templates and update sets have narrower purposes, and a board presents work.","clone"],["1.3","Clone data preserver","Keep a test instance's existing environment-specific configuration through a production-to-test clone. Which feature is designed to retain target data?","Data preserver","Table exclusion alone","Catalog user criteria","Notification subscription","A preserver retains selected target data. Exclusions prevent source data from being copied but do not by themselves preserve existing target values.","preserve"],["1.3","Clone exclusion","Avoid copying selected source table data during a clone. Which feature is relevant?","Table exclusion","Data preserver alone","Form view rule","Source control role","Exclusions govern source data copied to target; preservers retain target values, view rules select views, and roles govern access.","exclude"],["1.3","Clone profile","A team repeatedly refreshes different test environments with a standard set of exclusions, preservers and scripts. What packages these settings?","Clone profile","Update set batch","Catalog variable set","Form template","A clone profile groups clone-specific configuration; the alternatives group unrelated configuration or form inputs.","profile"],["1.3","Clone cleanup script","After a test environment refresh, a configured script must perform environment-specific cleanup. Which clone option supports this?","Cleanup script","Data preserver","Form header","Knowledge article","Cleanup scripts perform post-clone processing; a preserver restores data, not arbitrary cleanup.","profile"],["1.3","Clone release alignment","A clone source and target run different platform releases. Which risk should be planned for?","The target release may be changed to match the source","The clone only affects list columns","Both releases always remain unchanged","The clone only transfers update sets","The clone documentation describes target release alignment with the source. Treat it as a substantial environment operation.","clone"],["2.1","Unlicensed dependency","An app installation shows that a dependency needs to be procured from the Store. What should the administrator do?","Procure the dependency and synchronize Application Manager","Create a local dictionary entry with the dependency name","Ignore the dependency and enable the app","Grant every user admin","The dependency must be obtained and recognized before installation. Schema edits and privileges do not supply an entitlement.","install"],["2.1","Plugin activation request","A required plugin is not listed in Application Manager. What is the documented next route?","Request activation through ServiceNow support","Create a plugin with the same name in a form","Import its name as an Incident","Use a clone data preserver","Some plugins need provider activation; a missing listing is not a reason to fabricate a plugin record.","plugin"],["2.1","Demo data","A training installation should contain illustrative records, unlike the production installation. Which installation option is relevant?","Load demo data","Enable all update sets","Set every field mandatory","Hide the application menu","Demo data illustrates common use cases; it is not required business data and should be selected intentionally.","demo"],["2.1","Dependency status","An application details page lists a dependency as Not licensed. What does that indicate?","The necessary entitlement must be acquired","The app is already installed successfully","The dependency is an incident with no owner","Only the UI theme is missing","Not licensed is an entitlement issue; it is not equivalent to successful installation or missing UI personalization.","details"],["3.2","Form header attachments","A support agent needs to view and upload files associated with a specific record from its form. Which header control fits?","Attachments","Template bar","List breadcrumbs","Next record","Attachments manage record files; the template bar supplies values, breadcrumbs represent filters, and Next navigates records.","header"],["3.2","Adjacent record navigation","An analyst opens a record from a list and needs the next record in that list. Which classic form header control is relevant?","Next","Insert and Stay","Save","Template bar","Next navigates the source list sequence; inserting and saving change records, and templates fill values.","header"],["3.4","Save action","A user modifies an existing record and wants to persist it without leaving the form. Which standard context action fits?","Save","Insert and Stay","Next","Insert","Save keeps the existing record open; Insert and Stay creates a new record, Next navigates, and Insert creates another record.","menu"],["3.4","Insert action","An analyst wants to use the values on an existing form to create another record instead of changing the original. Which action creates a new record and normally returns to the list?","Insert","Save","Update","Next","Insert creates a record; Save and Update persist the existing record, while Next navigates. Availability is configurable.","menu"],["3.4","Insert and Stay","An analyst wants to use the current form values to create a new record and immediately continue editing that new record. Which action fits?","Insert and Stay","Save","Update","Previous","Insert and Stay creates and opens the new record, rather than modifying the original or navigating to an adjacent record.","menu"],["3.4","Update action","A user wants to save an existing record and return to the prior page. Which standard action fits?","Update","Save","Insert and Stay","Previous","Update saves and normally returns; Save remains on the form, Insert and Stay creates a record, and Previous navigates.","header"],["3.4","Reusable field presets","Agents repeatedly enter the same values on a particular table. What should an administrator configure to reduce repetitive entry?","Form template","Form section","View rule","Clone profile","A template supplies field values, whereas sections and views control presentation; clone profiles manage environment refresh.","template"],["3.5","View rule","An organization needs to show different form layouts when defined conditions are met. Which feature is intended to select the view?","View rule","Reference key","Notification weight","Transform map","View rules influence which view is presented; the other mechanisms govern reference storage, message handling or data import.","views"],["3.5","View preference","A user chooses a different form view and wants it to be their default when opening that form again. Where is that selection ordinarily retained?","User preference","A new table dictionary entry","A clone exclusion","An ACL condition","View selection can be saved as a preference, not as a schema change or authorization rule.","views"],["3.3","Form section","A shared form has become difficult to read because all fields are in one area. Which form configuration allows logical grouping?","Form section","Import set","CI reconciliation rule","Plugin dependency","Sections organize fields in a form layout without changing the underlying business records.","form"],["3.5","Related list configuration","An existing relationship needs to appear below a form for all users of a specified view. Which configuration is appropriate?","Configure related lists","Create duplicate columns for all children","Create an incident notification","Change a personal list sort","Related-list configuration exposes linked records. Copying child values would not preserve the underlying relationship.","form"],["3.8","Analytics overview","An administrator wants one location to browse available analytics dashboards, indicators, filters and exports. Which experience fits?","Analytics Overview","System Dictionary","Application Manager","Clone configuration","Analytics Overview organizes analytics artifacts; the others manage schema, software and cloning.","analytics"],["3.8","Data visualization","A user is building a modern Platform Analytics dashboard. What should be added rather than attempting to place an unconverted legacy report directly on it?","Platform Analytics data visualization","Legacy report object directly","Update set XML record","Catalog producer","Platform Analytics dashboards use supported data visualizations; legacy reports and PA widgets cannot simply be placed there directly.","visual"],["3.8","Dashboard filter","A dashboard viewer needs to restrict supported displayed content to one date range without changing stored incidents. What should be used?","Platform Analytics dashboard filter","Dictionary override","Import set coalesce","ACL grant","Dashboard filters alter the analytics view of data rather than modifying records or granting permissions.","filter"],["3.8","Breakdown interactive filter","A legacy PA dashboard should filter compatible widgets by the selected breakdown element. What needs configuring?","Use the breakdown source as an interactive filter","Change the indicator's unit to percent","Delete all widgets and rebuild the table","Create a catalog variable","The dashboard's configured breakdown/filter relationship determines which compatible widgets respond.","breakdown"],["3.8","Scheduled export","An analytics user wants a recurring export rather than manually downloading each time. Which artifact category should they look for?","Scheduled Exports","Form templates","Clone cleanup scripts","ACL operations","Scheduled exports are analytics artifacts; the other options support unrelated administration tasks.","analytics"],["4.4","Chat experience","An organization wants different Virtual Agent configurations for two support portals. Which configuration concept enables this?","Custom chat experiences","Two different sys_id values on one article","Dictionary override of incident priority","Two clone profiles","Chat experiences tailor conversations to their entry context. The alternatives do not define conversation routing.","va"],["4.4","Greeting setup topic","Before a Virtual Agent conversation begins its main support logic, users should receive a configured welcome. Which setup topic type is appropriate?","Greeting","Fallback","Closing","Feedback survey","Greeting starts the interaction, fallback handles unmatched requests, closing ends it, and feedback collects an evaluation.","setup"],["4.4","Fallback setup topic","The bot cannot identify a relevant support topic. Which setup mechanism is intended for an unmatched request?","Fallback","Greeting","Closing","Template bar","Fallback handles cases without a suitable topic; greeting and closing structure the beginning and end, and a template bar is unrelated.","setup"],["4.4","AI Search fallback","When no topic matches, a chat should search relevant indexed information rather than simply end. Which configured capability supports this?","AI Search fallback","Clone exclusion","Form view rule","Coalesce","AI Search can return search results as fallback when relevant topics cannot be found.","search"],["4.4","Live agent support","A user needs escalation from automated conversation to a human support agent. Which setup capability is relevant?","Live Agent Support topic","Catalog category alone","Notification subscription","Security hardening score","Live Agent Support is intended for escalation within an appropriately configured chat experience.","va"],["4.4","Topic discovery","A conversational request should be matched against supported topics from a user's words or intent. What is this process?","Topic discovery","CI identification","Reference key lookup","Update set retrieval","Topic discovery selects relevant conversational topics; IRE matches CIs, reference keys locate records and retrieval imports update sets.","search"],["5.5","Hardening compliance score","What does the Security Center hardening compliance score primarily reflect?","Alignment of assessed instance security configuration with hardening criteria","Percentage of incidents resolved within SLA","Probability that no attack will ever succeed","Percentage of records encrypted","The score describes security configuration compliance; it is not a breach probability or a guarantee.","hardening"],["5.5","Hardening functional impact","A recommended security property change might break an existing workflow. Which setting detail should be examined?","Functional impact","Incident assignment group","Catalog item order","Article expiry","Functional impact describes operational effects of the hardening setting; unrelated task fields do not assess that impact.","impact"],["5.5","Hardening score impact","Two noncompliant settings have different contributions to the hardening metric. Which setting detail describes the contribution?","Score impact","Notification weight","Incident impact","Form template default","Score impact describes the setting's influence on the posture score, not incident urgency or messaging priority.","impact"],["5.5","Hardening history","A security administrator wants to compare posture after a series of configuration improvements. Which Security Center feature supports this?","Hardening score history and trends","Task board lane names","List favorites","Import coalesce keys","Historical score trends help monitor posture changes; the other options provide no such metric.","security"],["5.5","Security scan findings","An administrator wants to review instance security scan findings rather than simply inspect the overall hardening percentage. Which interface combines those views?","Security Center","Employee Center alone","Catalog item designer","Form layout editor","Security Center surfaces scans and hardening posture; the other interfaces serve different purposes.","security"],["5.6","Instance security monitoring","Under a SaaS security partnership, should a customer stop monitoring its own instance security posture because the provider manages infrastructure?","No; the customer must still manage its instance security responsibilities","Yes; SaaS transfers every security obligation","Yes; instance roles no longer matter","Yes; only clone exclusions matter","Provider-managed infrastructure does not eliminate customer security governance. Monitor and remediate instance configuration in line with shared responsibilities.","shared"]];
CSA_FOCUS_ROWS.forEach(([task,title,q,correct,w1,w2,w3,e,ref],i)=>{const u=CSA_FOCUS_SOURCES[ref],id='focus'+String(i+1).padStart(3,'0');CSA_QUESTIONS.push({id,c2:task,c3:null,m:0,q,o:[correct,w1,w2,w3],a:[0],e,x:['Correct: '+e,'Incorrect for this requirement. '+e,'Incorrect for this requirement. '+e,'Incorrect for this requirement. '+e],difficulty:'medium',u,provenance:{kind:'original',authoring:'ai-assisted',review:'source-linked targeted review'}});if(!CSA_GLOSSARY.some(g=>g.k.toLowerCase()===title.toLowerCase()))CSA_GLOSSARY.push({k:title,c:'Objective '+task,d:e,t:'Scenario: '+q,u,s:[title]});CSA_MASTERY.push({task,title,scenario:q,correct,wrong:[w1,w2,w3],url:u});});

/* Additional focused decision tables. */
[["clone-control","Clone controls",["Requirement","Mechanism","Important distinction"],[["Avoid copying selected source data","Table exclusion","Does not itself retain prior target values"],["Retain target-specific values","Data preserver","Preserved data reapplied after exclusions"],["Perform post-clone processing","Cleanup script","Executes configured cleanup"],["Reuse a collection of options","Clone profile","Groups clone settings"]],"profile"],["clone-migration","Clone vs selective configuration transport",["Goal","Choose","Risk"],[["Refresh target with source instance data","Clone","May overwrite target data and change release"],["Deploy selected supported configuration","Update set","Not ordinary business record migration"],["Load structured rows","Import set and transform map","Validate match and mapping"]],"clone"],["app-install","Application dependency decisions",["Condition","Response"],[["Dependency licensed and available","Review and include in installation"],["Dependency not licensed","Procure entitlement"],["Required plugin unavailable in manager","Contact ServiceNow support"],["Training instance needs examples","Consider demo data"]],"install"],["form-actions","Classic form save actions",["Action","Record outcome","Navigation"],[["Save","Modify current record","Stay"],["Update","Modify current record","Return to prior page"],["Insert","Create new record","Normally return"],["Insert and Stay","Create new record","Open new record"]],"menu"],["form-tools","Form tools and configuration",["Need","Mechanism","Scope"],[["Arrange fields into logical areas","Form section","Selected view"],["Populate values repeatedly","Form template","Record input"],["Choose presentation by conditions","View rule","View selection"],["Show associated records","Related list","Related records"]],"form"],["analytics-types","Analytics experience compatibility",["Artifact","Purpose"],[["Data visualization","Show data in a supported chart or table"],["Dashboard","Arrange visualizations together"],["Filter","Limit displayed content based on conditions"],["Scheduled export","Deliver analytics output on schedule"]],"analytics"],["analytics-compat","Modern vs legacy analytics",["Requirement","Approach"],[["Add content to Platform Analytics dashboard","Use supported data visualization"],["Use a legacy report or PA widget on modern dashboard","Migrate or recreate in supported format"],["Filter compatible legacy PA widgets","Configure breakdown as interactive filter"]],"visual"],["va-topics","Virtual Agent conversation setup",["Moment","Setup capability"],[["Conversation begins","Greeting"],["No relevant intent or topic","Fallback, optionally AI Search"],["User needs human support","Live Agent Support"],["Collect response about experience","Feedback"],["Conversation ends","Closing"]],"va"],["va-selection","Virtual Agent routing decisions",["Requirement","Approach"],[["Different behavior in different portals","Custom chat experiences"],["Match request to a conversation topic","Topic discovery"],["Retrieve relevant search results if no topic matches","AI Search fallback"]],"search"],["hardening-impact","Security hardening prioritization",["Information","Meaning"],[["Score impact","Contribution to measured security posture"],["Functional impact","Operational effects of changing setting"],["Historical scores","Trend, not guarantee against breach"],["Scan findings","Specific issues requiring investigation"]],"impact"],["shared-security","Shared security responsibilities",["Area","Practical implication"],[["Provider-operated SaaS infrastructure","Provider manages the service infrastructure under its commitments"],["Instance data access","Customer configures and reviews access for its own users"],["Security posture","Customer monitors instance controls and remediates appropriately"],["Compliance","Assess applicable responsibilities and contractual commitments"]],"shared"]].forEach(([id,title,head,rows,ref])=>CSA_CHEATS.push({id:'focus-'+id,title,intro:'Compare the mechanisms; real outcomes can depend on permissions, experience and release.',head,rows,links:[['Official reference',CSA_FOCUS_SOURCES[ref]]]}));

/* Fourth mastery pass: original scenarios based on official documentation retrieved 2026-12-13. */
const CSA_PASS4_SOURCES={"form":"https://www.servicenow.com/docs/r/platform-user-interface/t_PersonalizeAForm.html","layout":"https://www.servicenow.com/docs/r/platform-administration/configure-form-layout.html","list":"https://www.servicenow.com/docs/r/platform-user-interface/c_PersonalLists.html","preferences":"https://www.servicenow.com/docs/r/platform-user-interface/c_UserPreferences.html","notify":"https://www.servicenow.com/docs/r/platform-administration/t_CreateANotification.html","health":"https://www.servicenow.com/docs/r/servicenow-platform/configuration-management-database-cmdb/r_CMDBHealthMetrics.html","healthoverview":"https://www.servicenow.com/docs/r/servicenow-platform/configuration-management-database-cmdb/overview-cmdb-health.html","compliance":"https://www.servicenow.com/docs/r/servicenow-platform/configuration-management-database-cmdb/c_Compliance.html","catalogpolicy":"https://www.servicenow.com/docs/r/servicenow-platform/service-catalog/c_ServiceCatalogUIPolicy.html","variables":"https://www.servicenow.com/docs/r/servicenow-platform/service-catalog/c_ServiceCatalogVariables.html","varset":"https://www.servicenow.com/docs/r/servicenow-platform/service-catalog/t_CreateAVariableSet.html","varorder":"https://www.servicenow.com/docs/r/servicenow-platform/service-catalog/c_DefineVariableSetLayout.html","defaultset":"https://www.servicenow.com/docs/r/application-development/system-update-sets/default-update-sets.html","scope":"https://www.servicenow.com/docs/r/application-development/system-update-sets/select-update-set-system-settings.html","setprops":"https://www.servicenow.com/docs/r/application-development/system-update-sets/update-sets-properties.html","preview":"https://www.servicenow.com/docs/r/application-development/system-update-sets/t_PreviewARemoteUpdateSet.html","setcreate":"https://www.servicenow.com/docs/r/application-development/system-update-sets/create-select-update-set.html","commit":"https://www.servicenow.com/docs/r/application-development/system-update-sets/t_CommitAnUpdateSet.html"};
const CSA_PASS4_ROWS=[["2.2","Personalize Form","Choose which eligible fields already present on a view are visible to one user.","Personalize Form","Configure Form Layout","Table extension","Dictionary override","Personalization is a user-level display choice. Adding a field not present in the shared layout requires configuration.","form"],["2.2","personalize_list","Which role, besides admin, is documented for personalizing a classic list?","personalize_list","personalize_form only","security_admin","source_control_admin","List personalization has a dedicated role, distinct from form or security administration.","list"],["2.2","Wrap column text","A user wants long descriptions to span multiple lines on their own list. Which preference meets the requirement?","Wrap column text","Change dictionary length","Create a field ACL","Change table inheritance","Text wrapping affects the display of existing values, not the database schema or permissions.","list"],["2.2","Rows per page","An analyst wants a different number of list records displayed per page without changing the table data. What should be adjusted?","User preference","Import set","Catalog variable","CMDB class","The number of displayed rows can be an individual UI preference.","preferences"],["2.2","Response time indicator","An administrator wants to display response-time information at the bottom of supported classic pages for troubleshooting. Which type of setting is relevant?","User preference","Field map","Catalog variable","Update set preview problem","Visibility of the response-time indicator can be configured as a UI preference.","preferences"],["3.3","Form personalization boundary","A user wants to expose a field that is absent from the shared form view. Personalize Form does not offer it. What should a suitably authorized administrator change?","Shared form layout","The user's notification subscriptions","The field's coalesce setting","The CI health metric","The shared layout must first contain the field. Personalization alone cannot add arbitrary fields to that layout.","form"],["3.3","Embedded list controls","A shared form needs to restrict which roles are offered the ability to create records through an embedded list. Which presentation configuration is relevant, alongside real ACLs?","Embedded list controls","Form template","Catalog variable set","Database view","List controls can configure related-list creation UI; authorization must still be enforced independently.","layout"],["3.9","Send to event creator","The person who triggered an event is already a notification recipient. Which notification setting allows including that person rather than excluding them?","Send to event creator","Event parm 1 contains recipient","Notification weight","Application scope","This option applies when the triggering person is also a recipient; it does not add every event creator unconditionally.","notify"],["3.9","Event parm 2 contains recipient","An event-driven notification expects a comma-separated recipient list in the event's second parameter. What should be configured?","Event parm 2 contains recipient","Event parm 1 contains recipient","Send to event creator","Catalog variable order","The selected parameter must correspond to the actual location of recipient data.","notify"],["3.9","Event recipient list","A developer passes two recipient identifiers in a supported event parameter. How should multiple recipients be represented for the notification option?","Comma-separated list","A new update set per recipient","A form section for each recipient","A CI relationship per recipient","The notification configuration expects recipients in a comma-separated parameter list.","notify"],["4.2","Catalog UI policy","An equipment catalog item needs a conditional mandatory accessory variable. Which declarative feature targets catalog variables?","Catalog UI policy","Ordinary Incident form layout","CMDB completeness","Update set preview","Catalog UI policies target catalog item variables and variable sets; ordinary form configuration is a separate layer.","catalogpolicy"],["4.2","Catalog UI policy precedence","Two different catalog UI policy actions target the same variable. Under the documented conflict rule, which order wins?","Lowest order value","Highest order value","Newest record always wins","Alphabetically first policy","ServiceNow documents precedence for competing actions by the lowest order.","catalogpolicy"],["4.2","Variable order","Two inputs on an item appear in the wrong sequence. Which setting directly controls a variable's placement order?","Order","Reference key","ACL operation","Notification weight","Variable Order controls placement, not eligibility or security.","variables"],["4.2","Variable set per-item order","A shared variable set should appear at a different position on one catalog item without altering the default for others. What can be configured?","Order on that item's variable set association","Global table inheritance","Default update set","Catalog item coalesce","The association can override the variable set's default order for that item.","varorder"],["4.2","Variable set internal name","A script needs to refer to a variable set whose display title can be edited. Which identifier is recommended in catalog client or UI policy scripts?","Internal name","Translated title","Catalog category label","Notification subject","Use the internal name rather than the presentation title.","varset"],["4.2","Variable versus target field","A user selects a color while ordering a laptop. Which configuration represents that input without automatically creating a new field on Task?","Catalog variable","Dictionary field on Task","Update set","CI attribute reconciliation rule","Variables capture order-specific information independently of target-table schema.","variables"],["5.4","CMDB completeness","A CI lacks a field required by its configured health policy. Which CMDB Health KPI category is relevant?","Completeness","Correctness","Compliance","Notification weight","Completeness addresses whether required or recommended CI information is populated.","health"],["5.4","CMDB correctness","A CMDB contains duplicate or stale CIs. Which health KPI category addresses such record-quality issues?","Correctness","Completeness","Compliance","Catalog fulfillment","Correctness measures issues including duplicate, stale and orphan CIs under configured metrics.","health"],["5.4","CMDB compliance","A CI configuration must be assessed against predefined audit requirements. Which CMDB Health KPI category addresses this?","Compliance","Completeness","Correctness only","List personalization","Compliance reflects evaluation against configured audit requirements.","health"],["5.4","CMDB relationship health","A dependency graph contains duplicate relationships between the same CIs. Which health feature is most relevant?","Relationship health indicators","Catalog UI policy actions","User preference settings","Form template defaults","Relationship health evaluates issues such as duplicate and orphan relationships.","healthoverview"],["5.4","Compliance template","A CMDB administrator wants to certify records against a defined set of expected values. Which functionality supports this?","Compliance templates and audits","Catalog order guides","List breadcrumbs","Update set default selection","CMDB Compliance provides template-based audits to check and address data discrepancies.","compliance"],["6.3","Default update set per scope","Two applications have distinct scopes. Can they each have a default update set?","Yes, one default per application scope","No, exactly one across all scopes","Yes, unlimited defaults in each scope","Only global scope may have one","Each scope has at most one set designated as default.","defaultset"],["6.3","Scope switching and current set","A developer changes the active application scope using the application picker. What happens to the current update-set context under the documented behavior?","It switches to the new scope's default update set","It always remains on the prior application's set","Every set is automatically completed","All current updates are deleted","The current context changes with scope; verify the selected set before configuration changes.","scope"],["6.3","Application scope on update set","A new update set is created while a scoped application is selected. Which application does the new set belong to?","The currently selected application scope","Every installed application","Always global","The most recently cloned instance","The creation form derives application scope from the current picker context.","setcreate"],["6.3","Automatic preview property","Which property controls automatic preview of retrieved update sets?","glide.update_set.auto_preview","glide.ui.personalize_form.role","glide.knowman.apply_article_read_criteria","glide.ui.response_time","The automatic preview property is an update-set control, not a UI or knowledge preference.","setprops"],["6.3","Missing application scope","A preview reports that the application scope for a retrieved update set is unavailable. What is the appropriate remedy?","Ensure the target has the required application scope before proceeding","Ignore the problem and commit immediately","Change personal list columns","Run a record producer","Target dependencies must be present or included; preview is intended to surface such problems.","preview"],["6.3","Preview problems related list","Where should a deployment operator inspect issues detected during update-set preview?","Update Set Preview Problems related list","Catalog task board","Knowledge feedback list","CMDB completeness dashboard","The preview problems list identifies deployment issues to address before committing.","preview"],["6.3","Cancel commit review","A commit warning indicates a potentially problematic configuration change. What is the appropriate controlled response?","Cancel and return to preview to reassess the change","Always commit regardless of warning","Delete the target's operational records","Use a UI policy to hide the warning","The documented commit process allows returning to preview to reevaluate problems.","commit"]];
CSA_PASS4_ROWS.forEach(([task,title,q,correct,w1,w2,w3,e,ref],i)=>{const u=CSA_PASS4_SOURCES[ref];CSA_QUESTIONS.push({id:'detail'+String(i+1).padStart(3,'0'),c2:task,c3:null,m:0,q,o:[correct,w1,w2,w3],a:[0],e,x:['Correct: '+e,...[w1,w2,w3].map(w=>w+' addresses a different mechanism or does not meet the stated requirement.')],difficulty:'medium',u,provenance:{kind:'original',authoring:'ai-assisted',review:'official source linked'}});if(!CSA_GLOSSARY.some(g=>g.k.toLowerCase()===title.toLowerCase()))CSA_GLOSSARY.push({k:title,c:'Objective '+task,d:e,t:'Scenario: '+q,u,s:[title]});});
[["2.2","Form Personalization plugin","Enables supported user-level form personalization; feature activation and roles may affect availability.","form"],["3.3","personalize_form","Role documented for configuring shared form and related-list layouts, alongside admin.","layout"],["2.2","Reset to column defaults","Restores an individual's list presentation to its shared default.","list"],["3.9","Notification table","Record table associated with the notification; this is separate from recipients and trigger.","notify"],["3.9","Notification trigger condition","Determines when a configured notification becomes eligible to send.","notify"],["3.9","Notification recipient","User, group or supported dynamic source configured to receive the message.","notify"],["4.2","Catalog UI policy action","Controls supported variable states such as mandatory, visible and read-only.","catalogpolicy"],["4.2","Variable set association","Links a reusable set of variables to an item and supports an item-specific order.","varorder"],["4.2","Variable question label","User-facing prompt for an input; distinguish it from a script identifier.","variables"],["5.4","CMDB Health dashboard","Aggregates configured health measures for classes, services, groups and relationships.","healthoverview"],["5.4","CI health group","A grouping used to aggregate or inspect CI health results.","healthoverview"],["5.4","Orphan relationship","Relationship health issue involving missing or invalid relationship endpoints; investigate the configured metric.","healthoverview"],["5.4","Duplicate relationship","Repeated CI relationship detected by applicable relationship health checks.","healthoverview"],["5.4","CMDB audit","Evaluates defined expectations and identifies discrepancies in records.","compliance"],["6.3","Retrieved update set","An update set obtained on the destination instance for preview and commit.","preview"],["6.3","Current update set","The selected set that captures supported changes in the active scope.","scope"],["6.3","Preview conflict","Issue found before commit that requires investigation and resolution.","preview"],["6.3","Application picker","Controls the current application scope and influences the update-set context.","scope"]].forEach(([task,k,d,ref])=>{if(!CSA_GLOSSARY.some(g=>g.k.toLowerCase()===k.toLowerCase()))CSA_GLOSSARY.push({k,c:'Objective '+task,d,t:'Review the linked documentation and test in a PDI where applicable.',u:CSA_PASS4_SOURCES[ref],s:[k]});});

/* Fourth-pass comparison tables. */
[["personal-form","Personal vs shared form fields",["Goal","Mechanism","Effect"],[["Hide eligible field for one user","Personalize Form","User-specific presentation"],["Add existing field to shared view","Form layout","Shared presentation"],["Change data type or length","Dictionary","Schema"],["Restrict sensitive data","ACL","Authorization"]],"form"],["personal-list","List display options",["Goal","Choose","Does not change"],[["Wrap long values","Wrap column text","Stored string"],["Restore shared defaults","Reset to column defaults","Other users' layouts"],["Change rows per page","User preference","Number of records in table"]],"list"],["notify-recipients","Notification event recipients",["Situation","Configuration"],[["Recipients supplied in first event parameter","Event parm 1 contains recipient"],["Recipients supplied in second parameter","Event parm 2 contains recipient"],["Triggering person is also recipient and should be included","Send to event creator"],["Multiple recipients in a parameter","Comma-separated recipient list"]],"notify"],["notify-context","Notification decision sequence",["Check","Question"],[["Trigger","Did configured event or record condition occur?"],["Recipient","Who is eligible based on configuration?"],["Event creator","Should an otherwise eligible initiator receive it?"],["Delivery","Review preferences, configuration and logs"]],"notify"],["catalog-policies","Catalog variables and policies",["Requirement","Tool"],[["Collect order-specific input","Variable"],["Reuse several inputs","Variable set"],["Conditionally require an input","Catalog UI policy action"],["Refer to a set in script","Internal name"]],"catalogpolicy"],["var-order","Variable placement",["Scope","Order mechanism"],[["One variable","Variable Order"],["Shared set","Set default order"],["One item needs a different set position","Item-specific variable set order"]],"varorder"],["health-kpi","CMDB health KPI classification",["Example","Metric"],[["Required CI field absent","Completeness"],["Duplicate or stale CI","Correctness"],["CI fails configured audit","Compliance"],["Duplicate CI relationship","Relationship health"]],"health"],["health-vs-ire","CMDB data quality versus ingestion",["Concern","Mechanism"],[["Assess existing records against quality criteria","CMDB Health"],["Evaluate expected attribute values","Compliance audit"],["Match incoming CI to existing CI","Identification"],["Control permitted source updates","Reconciliation"]],"healthoverview"],["scope-set","Application scope and update sets",["Action","Consequence"],[["Change scope","Current set switches to default of new scope"],["Create update set","Belongs to selected scope"],["Designate default","One default per scope"],["Start deployment work","Explicitly confirm current set"]],"scope"],["preview","Update-set preview remediation",["Issue","Response"],[["Required application missing","Install or otherwise make required application available"],["Conflict found","Investigate preview problem"],["Commit warning","Cancel and reassess when necessary"],["No relevant unresolved problems","Proceed under controlled change process"]],"preview"],["auto-preview","Update set context settings",["Setting","Purpose"],[["glide.update_set.auto_preview","Controls automatic preview on retrieval"],["Current update set","Captures applicable changes"],["Application picker","Determines active scope"],["Default set","Fallback selection for scope"]],"setprops"],["catalog-vs-form","Catalog form versus record form",["Need","Mechanism"],[["Capture an ordering choice","Catalog variable"],["Control catalog variable visibility","Catalog UI policy"],["Control record form layout","Form configuration"],["Secure underlying records","Applicable ACL"]],"variables"]].forEach(([id,title,head,rows,ref])=>CSA_CHEATS.push({id:'detail-'+id,title,intro:'Exam-oriented distinction; consult the release-specific documentation for exceptions.',head,rows,links:[['Official reference',CSA_PASS4_SOURCES[ref]]]}));

/* Fifth mastery expansion: source-linked core terminology, applied scenarios and supplementary API practice. */
const CSA_PASS5_SOURCES={"nav":"https://www.servicenow.com/docs/r/platform-user-interface/using-the-next-experience-global-header.html","ui":"https://www.servicenow.com/docs/r/application-development/understand-different-ui-experiences.html","task":"https://www.servicenow.com/docs/r/platform-administration/table-administration-and-data-management/c_TaskTable.html","fields":"https://www.servicenow.com/docs/r/platform-administration/table-administration-and-data-management/r_ImportantTaskTableFields.html","pa":"https://www.servicenow.com/docs/r/now-intelligence/performance-analytics/c_PerformanceAnalytics.html","indicator":"https://www.servicenow.com/docs/r/now-intelligence/performance-analytics/c_Indicators.html","job":"https://www.servicenow.com/docs/r/now-intelligence/performance-analytics/configure-job-indicator.html","historic":"https://www.servicenow.com/docs/r/now-intelligence/performance-analytics/collect-data-nowintel-solutions.html","hub":"https://www.servicenow.com/docs/r/now-intelligence/performance-analytics/c_UsePerformanceAnalyticsScorecards.html","logic":"https://www.servicenow.com/docs/r/build-workflows/workflow-studio/flow-logic.html","until":"https://www.servicenow.com/docs/r/build-workflows/workflow-studio/flow-logic-do-until.html","each":"https://www.servicenow.com/docs/r/build-workflows/workflow-studio/flow-logic-for-each.html","parallel":"https://www.servicenow.com/docs/r/build-workflows/workflow-studio/flow-logic-do-following-in-parallel.html","trigger":"https://www.servicenow.com/docs/r/build-workflows/workflow-studio/flow-triggers.html","gr":"https://www.servicenow.com/docs/r/api-reference/server-api-reference/c_GlideRecordAPI.html","gf":"https://www.servicenow.com/docs/r/api-reference/c_GlideFormAPI.html","ga":"https://www.servicenow.com/docs/r/api-reference/c_GlideAjaxAPI.html","portal":"https://www.servicenow.com/docs/r/platform-user-interface/service-portal/client-script-reference.html","identity":"https://www.servicenow.com/docs/r/platform-security/identity/configure-tables-and-fields.html","kb":"https://www.servicenow.com/docs/r/servicenow-platform/knowledge-management/create-a-knowledgebase.html","article":"https://www.servicenow.com/docs/r/servicenow-platform/knowledge-management/create-knowledge-article.html","valid":"https://www.servicenow.com/docs/r/servicenow-platform/knowledge-management/article-validity.html","version":"https://www.servicenow.com/docs/r/servicenow-platform/knowledge-management/create-new-article-version.html","block":"https://www.servicenow.com/docs/r/servicenow-platform/knowledge-management/create-modify-knowledge-block.html","feedback":"https://www.servicenow.com/docs/r/servicenow-platform/knowledge-management/create-article-feedback-agent.html"};
const CSA_PASS5_ROWS=[["1.4","Contextual app pill","Displays application context in the unified header.","nav","Which header element shows the current application context?","Contextual app pill","History menu","List breadcrumbs","Notification recipient"],["1.4","Global search","Searches accessible platform content rather than providing an application menu.","nav","A user knows a phrase in a record but not the module that opens it. Which header feature is intended to search content?","Global search","Application picker","Update set selector","Form template"],["1.4","Impersonation","An authorized administrator can act as a selected user for testing; end impersonation afterward.","nav","Test a restricted employee's experience without granting that employee administrator rights. Which mechanism fits?","Impersonate user","Elevate roles","Change instance URL","Change shared layout"],["1.4","Impersonation log","Records impersonation activity for review.","nav","Which evidence can an administrator inspect to investigate impersonation activity?","Impersonation logs","Catalog task variable values","CMDB completeness scores","List sorting preferences"],["1.4","Favorite folders","Organize saved navigation shortcuts into groups.","nav","A user has dozens of saved shortcuts and wants to organize them without changing application menus. Which feature fits?","Favorite folders","Knowledge base categories","Table extension","Update set batch"],["2.3","Classic Environment","Classic platform experience accessible alongside newer interfaces.","ui","A team needs to maintain an existing classic form while developing a workspace. What is the right mental model?","Different UI experiences can coexist","A workspace necessarily deletes classic forms","A new workspace requires an isolated database","All classic scripts automatically work in every UI"],["2.3","User presence","Supported interface feature showing other users present on a record.","ui","What feature helps users notice other agents viewing the same record in supported experiences?","User presence","Coalesce","Schema map","User criteria diagnostics"],["3.6","Assignment rule","Automates task assignment to a user or group under defined criteria.","task","New hardware tasks should be routed to a support group automatically. Which task feature fits?","Assignment rule","Personal list sorting","Dictionary display value","Knowledge block"],["3.6","Service level agreement (SLA)","Tracks task performance against an agreed timing requirement.","task","A manager must monitor whether tasks meet a time commitment. Which capability is designed for this?","Service level agreement","Form template","Reference key","Catalog category"],["3.6","Task number","Human-readable task identifier, distinct from the underlying sys_id.","fields","Which value should an agent normally quote when discussing an incident with a caller?","Task number","Dictionary record identifier","Update set name","Import set table label"],["3.6","Task active flag","Indicates whether a task remains active according to its lifecycle configuration.","fields","An analyst wants to focus a task list on active work rather than all historical tasks. Which field is directly relevant?","Active","Short description","Opened by","Work notes"],["3.6","Short description","Concise summary of what the task concerns.","fields","An analyst wants a brief subject line for a task that is distinct from its full details. Which field is intended?","Short description","sys_id","Assignment group","Work notes"],["3.6","Opened by","User recorded as opening a task, which need not be the assignee.","fields","A manager needs the person who opened a task, not who is currently responsible for it. Which field fits?","Opened by","Assigned to","Assignment group","Priority"],["3.6","Task priority","Represents urgency of handling under the applicable process configuration.","fields","A task must be ranked for attention independently of its assignment group. Which field is intended for this?","Priority","Opened by","Number","Additional comments"],["3.6","Task state","Records current lifecycle status; choices depend on the task class.","fields","Which field distinguishes an in-progress task from a closed task within its configured lifecycle?","State","sys_id","Opened by","Short description"],["3.6","Task description","Longer explanation of the request or issue, separate from its brief title.","fields","Where should a user record detailed issue context rather than the concise task heading?","Description","Number","Assignment group","State"],["3.8","Indicator","A regularly measured business performance metric.","indicator","A team needs to monitor open-incident volume at consistent intervals and analyze its trend. Which PA object defines the measurement?","Indicator","Form view","Catalog variable","ACL rule"],["3.8","Indicator source","Defines the underlying data population used by indicators.","pa","Several KPIs should measure the same set of qualifying Incident records. Which reusable analytics object specifies the population?","Indicator source","Update set","Dashboard tab","Knowledge base"],["3.8","Indicator score","Recorded value of an indicator for a collection interval.","pa","What is the measured numeric result of a KPI at a particular collection time called?","Indicator score","Indicator source","Reference qualifier","Task state"],["3.8","Breakdown","Provides dimensions through which indicator measurements can be analyzed.","pa","A manager wants a KPI separated by assignment group. Which analytics concept supplies that dimension?","Breakdown","Form layout","Application scope","Notification subscription"],["3.8","Data collection job","Collects indicator results and associated breakdown data as configured.","job","An indicator is defined but does not yet have a series of collected values. What operational mechanism needs to run?","Data collection job","Form personalization","Record producer","UI policy"],["3.8","Historical collection job","Collects scores for an earlier period and may overwrite scores for that period.","historic","A new breakdown needs historical data. Which action should be planned, including the possibility of replacing prior scores?","Run a suitable historical collection job","Edit every source record manually","Change the dashboard color","Install an unrelated plugin"],["3.8","Analytics Hub","Experience for examining trends, comparisons and breakdowns for an indicator.","hub","A user needs detailed analysis of the changes in a single indicator over time. Which analytics experience is designed for this?","Analytics Hub","Application Manager","System Dictionary","Update set preview"],["4.3","If flow logic","Executes a branch when a specified condition is true.","logic","An approval action should run only for requests above a threshold. Which flow logic should be used?","If","For Each","Wait for duration","Call Workflow"],["4.3","Else If flow logic","Checks another condition when an earlier condition branch is not selected.","logic","A flow needs a second conditional branch for a different request category after the first condition fails. Which logic fits?","Else If","For Each","Do the Following Until","Scheduled trigger"],["4.3","Else flow logic","Fallback branch when preceding conditions are not met.","logic","What branch handles the remaining cases when none of the preceding conditional branches is selected?","Else","If alone","For Each","Action output"],["4.3","For Each flow logic","Repeats operations for items in a supported collection.","each","A lookup returns several request items and each needs a separate processing step. Which flow logic fits?","For Each","Wait for duration","Else","Scheduled trigger"],["4.3","Do the Following Until","Runs a block and repeats until the end condition is met; runs at least once.","until","The loop end condition is already true before the first execution. How many times does Do the Following Until execute its body?","Once","Zero","Exactly twice","Indefinitely"],["4.3","Wait for a duration","Pauses a flow for a configured period or supported time.","logic","A process should allow a fixed response period before proceeding. Which flow logic is suitable?","Wait for a duration","For Each","Else","Record trigger"],["4.3","Wait for condition","Pauses a flow until a configured condition is satisfied.","logic","A flow must pause until a record meets a specified condition rather than simply waiting a fixed number of minutes. Which logic fits?","Wait for condition","Scheduled trigger","For Each","Call Workflow"],["4.3","Do the Following in Parallel","Provides multiple processing paths; avoids assuming an ordering between them.","parallel","Two independent activities can proceed in separate paths and must both complete before the next block. Which logic fits?","Do the Following in Parallel","Else If","Wait for duration only","Single sequential action"],["4.3","Decision table branching","Uses a configured decision table for multi-condition routing instead of nested branches.","logic","Many combinations of request properties determine the next route. Which logic can replace a long chain of nested conditions?","Make a decision","For Each","Wait for condition","Trigger only"],["4.3","Foreground flow execution","Runs in the current session context and may block user input until completion.","trigger","A long-running flow is configured to run in the foreground. What user-experience risk should be assessed?","Current session may be blocked","The flow cannot use actions","The trigger becomes a scheduled trigger","All records become public"],["4.3","Service Catalog trigger","Application-specific trigger for catalog-related flow execution.","trigger","A fulfillment flow should be triggered in the intended catalog-item context. Which trigger type should be used?","Service Catalog application trigger","Unrelated scheduled trigger","Any table record trigger by default","Knowledge article publication"],["4.1","Article Validity","Base configuration used to derive default article expiry.","kb","A knowledge manager wants newly created articles to default to a validity period. Which base setting controls this?","Article Validity","Article category","Notification weight","Reference key"],["4.1","Valid to","Article expiry date after which it no longer appears in search results.","valid","An article must stop appearing in search after a specified date. Which field directly governs the date?","Valid to","Opened by","Assignment group","Short description"],["4.1","Knowledge article template","Provides structured fields for creating an article when available.","article","Authors must create consistently structured troubleshooting articles. Which feature provides the layout for their content?","Knowledge article template","Incident assignment rule","Import field map","ACL wildcard"],["4.1","Article checkout","Creates an editable version of a published article under versioning.","version","An author needs to revise a published article using the supported version workflow. Which action starts the revision?","Check out the published article","Delete the published version","Create an update set for each paragraph","Change the catalog category"],["4.1","Knowledge block","Reusable knowledge content that can have its own eligibility criteria.","block","Several articles need the same controlled paragraph without independently maintaining copies. Which content mechanism fits?","Knowledge block","Form template","Dashboard filter","Task board"],["4.1","Knowledge feedback task","Work item for investigating and acting on knowledge feedback under configured functionality.","feedback","A knowledge team wants to address reported gaps and low-quality articles in a tracked workflow. What type of item supports this?","Knowledge feedback task","Catalog variable set","CI relationship","System property"],["5.2","sys_user_has_role","Association table representing users' roles.","identity","Which system table should be inspected when investigating user-to-role associations?","sys_user_has_role","sys_user_grmember","sys_db_object","sys_update_set"],["5.2","sys_user_grmember","Association table representing users' group memberships.","identity","Which system table represents memberships of users in groups?","sys_user_grmember","sys_user_has_role","sys_dictionary","sys_update_xml"],["6.4","GlideRecord.addQuery()","Adds a query condition before retrieval.","gr","A server-side script needs active records from a table. Which method adds the filtering condition before executing the query?","addQuery()","insert()","update()","next()"],["6.4","GlideRecord.query()","Executes the configured record query.","gr","A script has already constructed conditions with addQuery(). Which method executes the retrieval?","query()","setValue()","initialize()","insert()"],["6.4","GlideRecord.next()","Advances through results and indicates whether another record is available.","gr","After query(), which method advances to the next returned record in a typical server-side loop?","next()","addQuery()","insert()","setLimit()"],["6.4","GlideRecord.get()","Retrieves a record using an identifier or supported field/value lookup.","gr","A server script needs a known record by sys_id rather than iterating over a result set. Which method fits?","get()","initialize()","insert()","setLimit()"],["6.4","GlideRecord.getValue()","Retrieves the stored field value rather than its presentation.","gr","A script needs the stored value of a reference field instead of the user's name shown on the form. Which method fits?","getValue()","getDisplayValue()","setValue()","insert()"],["6.4","GlideRecord.getDisplayValue()","Returns a human-readable display value when supported.","gr","A script needs a readable reference label in a message instead of the stored identifier. Which method fits?","getDisplayValue()","getValue()","initialize()","deleteRecord()"],["6.4","GlideRecord.initialize()","Prepares a new record for insertion.","gr","A script should prepare a new record and assign field values before inserting it. Which method starts this operation?","initialize()","next()","query()","deleteRecord()"],["6.4","GlideRecord.insert()","Creates a new record in the database.","gr","A script has initialized and populated a new record. Which method persists it as a new row?","insert()","addQuery()","getValue()","next()"],["6.4","GlideRecord.update()","Persists changes to an existing record; avoid unnecessary recursive updates in business rules.","gr","A standalone authorized server script has retrieved and modified an existing record. Which method persists the changes?","update()","query()","next()","getDisplayValue()"],["6.4","GlideRecord.setValue()","Assigns a field value to the record object; persistence is a separate operation.","gr","A script must set a field on a retrieved record before saving it. Which method assigns its value?","setValue()","query()","getValue()","next()"],["6.4","GlideRecord.setLimit()","Limits the number of records returned by a query.","gr","A developer needs to retrieve only a bounded number of records in a test query. Which method sets a result limit?","setLimit()","setValue()","insert()","getDisplayValue()"],["6.4","GlideRecord.orderBy()","Requests ascending ordering of query results by a field.","gr","A server-side query must return records in ascending order of a selected field. Which method fits?","orderBy()","setValue()","initialize()","insert()"],["6.4","GlideForm.getValue()","Reads a form field's current value on the client.","gf","A client script needs the current value entered in a form field. Which API method fits?","g_form.getValue()","g_form.setReadOnly()","g_form.setMandatory()","GlideRecord.insert()"],["6.4","GlideForm.setValue()","Sets a field value in the client form; not itself a database commit.","gf","A client script needs to prepopulate a visible form field before submission. Which method fits?","g_form.setValue()","g_form.getValue()","g_form.setReadOnly()","GlideRecord.query()"],["6.4","GlideForm.setMandatory()","Changes whether a supported field requires a value in the form.","gf","A client-side requirement changes when a field must be filled in. Which method is appropriate?","g_form.setMandatory()","g_form.getValue()","g_form.setDisplay()","GlideRecord.setLimit()"],["6.4","GlideForm.setReadOnly()","Changes whether a supported form field can be edited; not an authorization boundary.","gf","Which client API changes form editability but cannot replace a server-side write ACL?","g_form.setReadOnly()","GlideRecord.query()","GlideAjax.getXMLAnswer()","GlideRecord.insert()"],["6.4","GlideForm.setDisplay()","Changes visibility of a supported field on the form, subject to API constraints.","gf","A client script needs to hide a nonmandatory field in a supported UI. Which method changes display?","g_form.setDisplay()","g_form.getValue()","GlideRecord.update()","GlideRecord.orderBy()"],["6.4","GlideAjax.getXMLAnswer()","Obtains a server answer asynchronously through a callback.","ga","A supported client script should request server information without blocking while waiting for the response. Which call fits?","getXMLAnswer(callback)","getXMLWait()","GlideRecord.insert()","g_form.setMandatory()"],["6.4","GlideAjax.getXML()","Performs an asynchronous server request and delivers the response to a callback.","ga","Which method receives the full response through a callback for asynchronous client-server communication?","getXML(callback)","getXMLWait()","g_form.getValue()","GlideRecord.next()"],["6.4","Synchronous GlideAjax limitation","getXMLWait() is not supported in Service Portal; use an asynchronous alternative.","portal","A classic client script uses getXMLWait() and must be adapted for Service Portal. What should change?","Use an asynchronous GlideAjax callback","Keep the synchronous call unchanged","Replace the call with an update set","Add an ACL granting every user admin"]];
CSA_PASS5_ROWS.forEach(([task,k,d,ref,q,correct,w1,w2,w3],i)=>{const u=CSA_PASS5_SOURCES[ref];const supplementary=/^GlideRecord\.|^GlideForm\.|^GlideAjax\.|^Synchronous GlideAjax/.test(k);if(!CSA_GLOSSARY.some(g=>g.k.toLowerCase()===k.toLowerCase()))CSA_GLOSSARY.push({k,c:supplementary?'Supplementary scripting':'Objective '+task,d,t:supplementary?'API-level enrichment beyond the published objective wording.':'Review the official reference for configuration details.',u,s:[k]});CSA_QUESTIONS.push({id:'concept'+String(i+1).padStart(3,'0'),c2:task,c3:null,m:0,q,o:[correct,w1,w2,w3],a:[0],e:d,x:[d,...[w1,w2,w3].map(w=>w+' does not match the requirement described. '+d)],difficulty:'medium',u,supplementary,provenance:{kind:'original',authoring:'ai-assisted',review:'source-linked; not an exhaustive audit'}})});
[["1.4","Unified header","Navigation shell providing menus and contextual controls across supported experiences.","nav"],["3.8","KPI Details","Experience for examining an indicator's scores and associated analysis.","indicator"],["4.3","Parallel path output dependency","Data pills cannot be passed directly between independent parallel paths because completion order is not guaranteed.","parallel"],["4.3","Loop-local data pill","Values assigned inside For Each are available to actions in the same branch; design explicit outputs for reuse.","each"],["4.3","Changed Fields array","Collection exposed by supported updated record triggers for iteration through changed values.","trigger"],["4.1","Knowledge base Article Templates related list","Limits available article templates when the relevant advanced feature is enabled and templates are configured.","kb"],["4.1","Knowledge block user criteria","Controls eligibility to read the reusable content block separately from the surrounding article.","block"],["6.4","GlideRecord result set","Collection of records returned after executing a configured query.","gr"],["6.4","GlideRecord.hasNext()","Checks whether a further result is available without advancing to it.","gr"],["6.4","GlideForm client context","The form object operates on client presentation and values, not universal server-side data enforcement.","gf"]].forEach(([task,k,d,ref])=>{if(!CSA_GLOSSARY.some(g=>g.k.toLowerCase()===k.toLowerCase()))CSA_GLOSSARY.push({k,c:'Objective '+task,d,t:'Review official documentation for release-specific details.',u:CSA_PASS5_SOURCES[ref],s:[k]})});
