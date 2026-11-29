(function () {
  'use strict';
  if (window.THAHelpRuntime && window.THAHelpRuntime.version === 'R72') return;
  const payload = window.THAHelpContentV1;
  if (!payload || !payload.entries) {
    console.error('[THA Help] Content bundle is missing; contextual help was not started.');
    return;
  }
  const STATIC_BINDINGS = [
    ['THA-HLP-0056', '#settings .settings-shortcuts > button[onclick="show(\'backup\')"]'],
    ['THA-HLP-0058', '#settings .settings-shortcuts > button[onclick="show(\'profileGuide\')"]'],
    ['THA-HLP-0059', '#settings .settings-shortcuts > button[onclick="show(\'userGuide\')"]'],
    ['THA-HLP-0060', '#settings .settings-shortcuts > button[onclick="show(\'softwareUpdate\')"]'],
    ['THA-HLP-0061', '#settings .settings-shortcuts > button[onclick="show(\'monitor\')"]'],
    ['THA-HLP-0062', '#settings .settings-shortcuts > button[onclick="show(\'factoryResetPage\')"]'],
    ['THA-HLP-0057', '#userGuide #appLanguageSelect'],

    ['THA-HLP-0006', '#ctFormCard .ct-actions > button[onclick="ctSave()"]'],
    ['THA-HLP-0007', '#contractsApp .ct-actions > button[onclick="ctOpenChatGPT()"]'],
    ['THA-HLP-0008', '#ctFormCard .ct-actions > button[onclick="ctPrint()"]'],
    ['THA-HLP-0044', '#report188Email > .pr-card .actions > button[onclick="report188SaveEmailSettings()"]'],
    ['THA-HLP-0051', '#monitor button[onclick="window.runAccountingStorageComparison()"]'],
    ['THA-HLP-0015', '.accountancy-nav > button[onclick="show(\'home\')"]'],
    ['THA-HLP-0016', '.accountancy-nav > button[onclick="show(\'entry\')"]'],
    ['THA-HLP-0017', '.accountancy-nav > button[onclick="show(\'records\')"]'],
    ['THA-HLP-0018', '.accountancy-nav > button[onclick="show(\'invoices\')"]'],
    ['THA-HLP-0019', '.accountancy-nav > button[onclick="show(\'customers\')"]'],
    ['THA-HLP-0020', '.accountancy-nav > button[onclick="show(\'report\')"]'],
    ['THA-HLP-0023', '#categoryPickerButton'],
    ['THA-HLP-0025', '#entryReceiptRemove'],
    ['THA-HLP-0024', '#entryReceiptField .receipt-actions > button[onclick*="entryReceiptGallery"]'],
    ['THA-HLP-0040', '#report188Builder .actions > button[onclick="report188ConfirmComplete()"]'],
    ['THA-HLP-0041', '#report188Builder .actions > button[onclick="report188CheckDue()"]'],
    ['THA-HLP-0043', '#report188Calendar .actions > button[onclick="report188CheckDue()"]'],
    ['THA-HLP-0045', '#fullBackupButton'],
    ['THA-HLP-0046', '#fullRestoreButton'],
    ['THA-HLP-0048', '#toggleActivityArchiveButton'],
    ['THA-HLP-0049', '#runIndexedDBSelfTestButton'],
    ['THA-HLP-0064', '#factoryResetConvertButton'],
    ['THA-HLP-0065', '#factoryResetEmergencyButton'],
    ['THA-HLP-0066', '#factoryResetNext'],
    ['THA-HLP-0067', '#factoryResetFinalButton'],
    ['THA-HLP-0073', '#appReloadUpdate'],
    ['THA-HLP-0087', '#prCompleteToggle'],
    ['THA-HLP-0089', '#prDetailProfitReportButton'],
    ['THA-HLP-0075', '[data-pr-nav="project-hub"]'],
    ['THA-HLP-0077', '[data-pr-nav="control"]'],
    ['THA-HLP-0099', '#prPage-partners .pr-actions > button[onclick="prResetPerson(\'partner\')"]'],
    ['THA-HLP-0103', '#prPage-workers .pr-actions > button[onclick="prResetPerson(\'worker\')"]'],
    ['THA-HLP-0070', '#helpContactForm > .pr-actions > button[type="submit"]'],
    ['THA-HLP-0042', '#report188Calendar .actions > button[onclick="report188ConfirmComplete()"]'],
    ['THA-HLP-0047', '#monitor button[onclick="toggleMonitorVersionInfo()"]'],
    ['THA-HLP-0052', '#monitor button[onclick="exportDiagnosticReport()"]'],
    ['THA-HLP-0053', '#monitor button[onclick="runFullStorageAudit()"]'],
    ['THA-HLP-0054', '#monitor button[onclick="exportMonitorCSV()"]'],
    ['THA-HLP-0055', '#monitor button[onclick="runMonitorSelfCheck()"]'],
    ['THA-HLP-0026', '#entry .actions > button[onclick="saveEntry()"]'],
    ['THA-HLP-0028', '#expenseCategoryAddScreen .actions > button[onclick="saveExpenseCategory()"]'],
    ['THA-HLP-0030', '#invoiceEditor .actions > button[onclick="saveInvoice()"]'],
    ['THA-HLP-0031', '#invoiceEditor .actions > button[onclick="saveAndPrintInvoice()"]'],
    ['THA-HLP-0032', '#customers .actions > button[onclick="saveCustomer()"]'],
    ['THA-HLP-0033', '#customers .actions > button[onclick="resetCustomerForm()"]'],
    ['THA-HLP-0029', '#invoiceListArea .invoice-quick-actions > button[onclick="newInvoice()"]'],
    ['THA-HLP-0034', '#report188Menu .report188-menu-grid > button[onclick="report188Navigate(\'builder\')"]'],
    ['THA-HLP-0035', '#report188Menu .report188-menu-grid > button[onclick="report188Navigate(\'archive\')"]'],
    ['THA-HLP-0036', '#report188Menu .report188-menu-grid > button[onclick="report188Navigate(\'inbox\')"]'],
    ['THA-HLP-0037', '#report188Menu .report188-menu-grid > button[onclick="report188Navigate(\'calendar\')"]'],
    ['THA-HLP-0038', '#report188Menu .report188-menu-grid > button[onclick="report188Navigate(\'email\')"]'],
    ['THA-HLP-0084', '#prPage-new .pr-actions > button[onclick="prSaveProject()"]'],
    ['THA-HLP-0085', '#prPage-new .pr-actions > button[onclick="prResetProject()"]'],
    ['THA-HLP-0086', '#prPage-detail .pr-detail-actions > button[onclick="prEditCurrent()"]'],
    ['THA-HLP-0088', '#prPage-detail .pr-detail-actions > button[onclick="prDeleteCurrent()"]'],
    ['THA-HLP-0098', '#prPage-partners .pr-actions > button[onclick="prSavePerson(\'partner\')"]'],
    ['THA-HLP-0100', '#prPage-contractors .pr-actions > button[onclick="prSaveContractor()"]'],
    ['THA-HLP-0102', '#prPage-workers .pr-actions > button[onclick="prSavePerson(\'worker\')"]'],
    ['THA-HLP-0107', '#prPage-company-hub .pr-list > button[onclick="coOpenCompanyMode(\'add\')"]'],
    ['THA-HLP-0108', '#prPage-company-hub .pr-list > button[onclick="coOpenCompanyMode(\'list\')"]'],
    ['THA-HLP-0109', '#prPage-company-hub .pr-list > button[onclick="prPage(\'company-profit\')"]'],
    ['THA-HLP-0110', '#prPage-company-hub .co-actions > button[onclick="coSaveCompany()"]'],
    ['THA-HLP-0111', '#prPage-company-hub .co-actions > button[onclick="coResetCompany()"]'],
    ['THA-HLP-0112', '#prPage-company-hub .co-actions > button[onclick="coSaveJob()"]'],
    ['THA-HLP-0113', '#prPage-company-hub .co-actions > button[onclick="coResetJob()"]'],
    ['THA-HLP-0114', '#prPage-company-hub .co-actions > button[onclick="coSaveSub()"]'],
    ['THA-HLP-0116', '#prPage-company-hub #coPackageFinance .co-actions > button[onclick="coAddPackageExpense()"]'],
    ['THA-HLP-0117', '#prPage-company-hub #coPaymentArea .co-actions > button[onclick="coRecordPayment()"]'],
    ['THA-HLP-0118', '#invoicePaidModal .invoice-paid-actions > button[onclick="confirmInvoicePaid()"]'],
    ['THA-HLP-0005', '#contractsWorkspace .ct-newbar > button[onclick="ctNew()"]'],
    ['THA-HLP-0068', '#profileGuide .pr-actions > button[onclick="prSaveProfile()"]'],
    ['THA-HLP-0069', '#profileGuide .pr-actions > button[onclick="prRemoveLogo()"]'],
    ['THA-HLP-0071', '#helpContactForm .pr-actions > button[onclick="resetHelpContactForm()"]'],
    ['THA-HLP-0001', '#appLauncher .launcher-actions > button[onclick="openAccountancy()"]'],
    ['THA-HLP-0002', '#appLauncher .launcher-actions > button[onclick="openProjectsApp()"]'],
    ['THA-HLP-0003', '#appLauncher .launcher-actions > button[onclick="openContractsApp()"]'],
    ['THA-HLP-0004', '#appLauncher .launcher-actions > button[onclick="openSettingsHub()"]'],
    ['THA-HLP-0009', '#accountancyHome .accountancy-home-grid > button[onclick="show(\'home\')"]'],
    ['THA-HLP-0010', '#accountancyHome .accountancy-home-grid > button[onclick="show(\'entry\')"]'],
    ['THA-HLP-0011', '#accountancyHome .accountancy-home-grid > button[onclick="show(\'records\')"]'],
    ['THA-HLP-0012', '#accountancyHome .accountancy-home-grid > button[onclick="show(\'invoices\')"]'],
    ['THA-HLP-0013', '#accountancyHome .accountancy-home-grid > button[onclick="show(\'customers\')"]'],
    ['THA-HLP-0014', '#accountancyHome .accountancy-home-grid > button[onclick="show(\'report\')"]'],
    ['THA-HLP-0021', '#home .actions.no-print > button[onclick="refreshAll()"]'],
    ['THA-HLP-0022', '#home .actions.no-print > button[onclick="setPeriod()"]'],
    ['THA-HLP-0027', '#entry .actions > button[onclick="resetEntry()"]'],
    ['THA-HLP-0039', '#report .actions > button[onclick="printReport()"]'],
    ['THA-HLP-0063', '#factoryResetPage .factory-reset-button[onclick="openFactoryReset()"]'],
    ['THA-HLP-0074', '.pr-sidebar > button[data-pr-nav="workspace"]'],
    ['THA-HLP-0078', '#prPage-workspace .pr-list > button.pr-project-card:nth-child(1)'],
    ['THA-HLP-0080', '#prPage-workspace .pr-list > button.pr-project-card:nth-child(3)'],
    ['THA-HLP-0076', '.pr-sidebar > button[data-pr-nav="company-hub"]'],
    ['THA-HLP-0078', '.pr-sidebar > button[data-pr-nav="project-hub"]'],
    ['THA-HLP-0080', '.pr-sidebar > button[data-pr-nav="control"]'],
    ['THA-HLP-0081', '#prPage-project-hub .pr-list > button[onclick="prPage(\'new\')"]'],
    ['THA-HLP-0082', '#prPage-project-hub .pr-list > button[onclick="prPage(\'list\')"]'],
    ['THA-HLP-0083', '#prPage-new #prPartnerFields .pr-share-actions > button[onclick="prAddPartnerShareRow()"]'],
    ['THA-HLP-0090', '#prDetailSubnav > button[data-pr-sub="summary"]'],
    ['THA-HLP-0091', '#prDetailSubnav > button[data-pr-sub="income"]'],
    ['THA-HLP-0092', '#prDetailSubnav > button[data-pr-sub="expenses"]'],
    ['THA-HLP-0093', '#prDetailSubnav > button[data-pr-sub="wages"]'],
    ['THA-HLP-0094', '#prDetailSubnav > button[data-pr-sub="tools"]'],
    ['THA-HLP-0095', '#prDetailSubnav > button[data-pr-sub="food"]'],
    ['THA-HLP-0096', '#prDetailSubnav > button[data-pr-sub="report"]'],
    ['THA-HLP-0097', '#prPage-profit .pr-actions > button[onclick="prOpenProfitReport()"]'],
    ['THA-HLP-0101', '#prPage-contractors .pr-actions > button[onclick="prResetContractor()"]'],
    ['THA-HLP-0115', '#prPage-company-hub .co-actions > button[onclick="coResetSub()"]'],
    ['THA-HLP-0079', '#prPage-workspace .pr-list > button[onclick="prOpenCompanyHubFromWorkspace()"]'],
    ['THA-HLP-0104', '#prPage-control .co-control-grid > button[onclick="prPage(\'partners\')"]'],
    ['THA-HLP-0105', '#prPage-control .co-control-grid > button[onclick="prPage(\'workers\')"]'],
    ['THA-HLP-0106', '#prPage-control .co-control-grid > button[onclick="prPage(\'contractors\')"]'],
    ['THA-HLP-0122', '#categoryPickerMenu .category-option[onclick="chooseCategoryFromButton(this)"]'],
    ['THA-HLP-0123', '#categoryPickerMenu .category-option-new[onclick="openExpenseCategoryAddScreen(this.dataset.addGroup)"]'],
    ['THA-HLP-0126', '#entrySavedDialog button[onclick="closeEntrySavedDialog()"]'],
    ['THA-HLP-0140', '#invoicePreview .actions.no-print > button[onclick="openInvoicePrintView()"]']
  ];
  if (STATIC_BINDINGS.some(binding => !Array.isArray(binding) || binding.length !== 2 || binding.some(value => typeof value !== 'string' || !value.trim()))) {
    console.error('[THA Help] Invalid static binding table; contextual help was not started.');
    return;
  }
  const FIELD_LABELS = {
    en:{purpose:'Purpose',when:'When to use',how:'How to use',inputs:'Inputs',result:'Expected result',notes:'Important notes'},
    fa:{purpose:'هدف',when:'زمان استفاده',how:'روش استفاده',inputs:'ورودی‌ها',result:'نتیجه مورد انتظار',notes:'نکات مهم'},
    ar:{purpose:'الغرض',when:'متى تستخدم',how:'كيفية الاستخدام',inputs:'المدخلات',result:'النتيجة المتوقعة',notes:'ملاحظات مهمة'},
    ckb:{purpose:'ئامانج',when:'کاتی بەکارهێنان',how:'چۆنیەتی بەکارهێنان',inputs:'زانیارییە پێویستەکان',result:'ئەنجامی چاوەڕوانکراو',notes:'تێبینی گرنگ'},
    kmr:{purpose:'Armanc',when:'Kengê were bikaranîn',how:'Çawa were bikaranîn',inputs:'Têketin',result:'Encama hêvîkirî',notes:'Têbînîyên girîng'},
    tr:{purpose:'Amaç',when:'Ne zaman kullanılır',how:'Nasıl kullanılır',inputs:'Girdiler',result:'Beklenen sonuç',notes:'Önemli notlar'},
    pl:{purpose:'Cel',when:'Kiedy używać',how:'Jak używać',inputs:'Dane wejściowe',result:'Oczekiwany wynik',notes:'Ważne uwagi'},
    ur:{purpose:'مقصد',when:'کب استعمال کریں',how:'استعمال کا طریقہ',inputs:'درکار معلومات',result:'متوقع نتیجہ',notes:'اہم نوٹس'},
    pa:{purpose:'ਉਦੇਸ਼',when:'ਕਦੋਂ ਵਰਤਣਾ ਹੈ',how:'ਕਿਵੇਂ ਵਰਤਣਾ ਹੈ',inputs:'ਲੋੜੀਂਦੀ ਜਾਣਕਾਰੀ',result:'ਉਮੀਦ ਕੀਤਾ ਨਤੀਜਾ',notes:'ਜ਼ਰੂਰੀ ਨੋਟ'},
    prs:{purpose:'هدف',when:'زمان استفاده',how:'روش استفاده',inputs:'ورودی‌ها',result:'نتیجه مورد انتظار',notes:'نکات مهم'},
    ps:{purpose:'موخه',when:'کله یې وکاروئ',how:'د کارولو طریقه',inputs:'اړین معلومات',result:'تمه کېدونکې پایله',notes:'مهمې یادونې'}
  };
  const RTL_LANGS = new Set(['fa','ar','ckb','ur','prs','ps']);
  let lastHelpId=null,overlay=null,card=null,lastFocused=null;
  function selectedLanguage(){
    const select=document.getElementById('appLanguageSelect'),selected=select&&select.value;
    if(selected&&payload.meta.languages.includes(selected))return selected;
    try{
      const saved=window.HandymanUIDomainGatewayV264&&window.HandymanUIDomainGatewayV264.states&&window.HandymanUIDomainGatewayV264.states.support&&window.HandymanUIDomainGatewayV264.states.support.preferences;
      if(saved&&payload.meta.languages.includes(saved))return saved;
    }catch(_){}
    return 'en';
  }
  function closeHelp(){
    if(!overlay)return;
    overlay.hidden=true;overlay.setAttribute('aria-hidden','true');
    if(lastFocused&&lastFocused.isConnected&&typeof lastFocused.focus==='function')lastFocused.focus();
  }
  function openFullGuide(){
    closeHelp();
    if(typeof window.show==='function')window.show('userGuide');
    else{
      document.querySelectorAll('.panel').forEach(panel=>panel.classList.remove('active'));
      const guide=document.getElementById('userGuide');if(guide)guide.classList.add('active');
    }
    const guide=document.getElementById('userGuide');
    if(guide&&typeof guide.scrollIntoView==='function')guide.scrollIntoView({behavior:'auto',block:'start'});
  }
  function addText(parent,tag,text,className){
    const node=document.createElement(tag);node.textContent=String(text==null?'':text);
    if(className)node.className=className;parent.appendChild(node);return node;
  }
  function openHelp(helpId){
    const entry=payload.entries[helpId];
    if(!entry){openFullGuide();return false;}
    if(!overlay)createInterface();
    lastFocused=document.activeElement;
    lastHelpId=helpId;
    const lang=selectedLanguage(),direction=RTL_LANGS.has(lang)?'rtl':'ltr';
    const translation=entry.translations[lang]||entry.translations.en,labels=FIELD_LABELS[lang]||FIELD_LABELS.en;
    card.replaceChildren();card.lang=lang;card.dir=direction;
    addText(card,'div',helpId,'tha-help-id');
    addText(card,'h2',entry.label||helpId,'tha-help-title');
    ['purpose','when','how','inputs','result','notes'].forEach(field=>{
      const section=document.createElement('section');section.className='tha-help-field';
      addText(section,'h3',labels[field]);addText(section,'p',translation[field]);card.appendChild(section);
    });
    const actions=document.createElement('div');actions.className='tha-help-actions';
        const close=document.createElement('button');close.type='button';close.className='tha-help-primary';
    close.textContent=lang==='fa'?'بستن':'Close';close.addEventListener('click',closeHelp);
    actions.append(close);card.appendChild(actions);
    overlay.hidden=false;overlay.setAttribute('aria-hidden','false');card.focus();
    return true;
  }
  function createInterface(){
    const style=document.createElement('style');style.id='tha-help-runtime-style';
    style.textContent=
      '.tha-help-control-wrap{display:inline-flex;align-items:center;gap:5px;max-width:100%;vertical-align:middle}' +
      '.tha-help-control-wrap[hidden]{display:none!important}' +
      '.accountancy-nav .tha-help-control-wrap{width:100%}' +
      '.pr-list > .tha-help-control-wrap{display:flex;width:100%;min-width:0}' +
      '.pr-list > .tha-help-control-wrap > .pr-project-card{width:100%}' +
      '.tha-help-control-wrap > [data-help-id]{flex:1 1 auto;min-width:0}' +
      '.tha-help-trigger{display:inline-flex!important;align-items:center!important;justify-content:center!important;flex:0 0 28px!important;width:28px!important;height:28px!important;min-width:28px!important;min-height:28px!important;padding:0!important;border:1px solid #cbd4df!important;border-radius:50%!important;background:#edf1f6!important;color:#142b4a!important;font-size:16px!important;font-weight:800!important;line-height:1!important;box-shadow:none!important}' +
      '.tha-help-trigger:focus{outline:3px solid #8db9f5;outline-offset:1px}' +
      '#thaHelpOverlay{position:fixed;inset:0;z-index:2147482500;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(10,22,40,.66)}' +
      '#thaHelpOverlay[hidden]{display:none}' +
      '#thaHelpOverlay .tha-help-card{width:min(100%,620px);max-height:86vh;overflow:auto;background:#fff;color:#172235;border:1px solid #dce2ea;border-radius:18px;padding:20px;box-shadow:0 18px 60px #0005;text-align:start}' +
      '#thaHelpOverlay .tha-help-id{font-size:12px;font-weight:800;color:#657286;letter-spacing:.5px}' +
      '#thaHelpOverlay .tha-help-title{font-size:21px;line-height:1.35;color:#142b4a;margin:7px 0 16px}' +
      '#thaHelpOverlay .tha-help-field{border-top:1px solid #e6eaf0;padding:10px 0}' +
      '#thaHelpOverlay .tha-help-field h3{font-size:14px;color:#142b4a;margin:0 0 5px}' +
      '#thaHelpOverlay .tha-help-field p{font-size:15px;line-height:1.65;margin:0;white-space:pre-wrap}' +
      '#thaHelpOverlay .tha-help-actions{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:12px}' +
      '#thaHelpOverlay .tha-help-actions button{min-height:44px;padding:10px 14px}' +
      '#thaHelpOverlay .tha-help-primary{background:#142b4a;color:#fff}' +
      '#thaHelpOverlay .tha-help-secondary{background:#edf1f6;color:#142b4a}' +
      '@media print{.tha-help-trigger,#thaHelpOverlay{display:none!important}}';
    document.head.appendChild(style);
    overlay=document.createElement('div');overlay.id='thaHelpOverlay';overlay.hidden=true;
    overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-hidden','true');
    overlay.addEventListener('click',event=>{if(event.target===overlay)closeHelp();});
    card=document.createElement('div');card.className='tha-help-card';card.tabIndex=-1;
    overlay.appendChild(card);document.body.appendChild(overlay);
    document.addEventListener('keydown',event=>{if(event.key==='Escape'&&overlay&&!overlay.hidden)closeHelp();});
  }
  function syncHelpWrapper(target){
    const wrapper=target&&target.parentElement;
    if(!wrapper||!wrapper.classList.contains('tha-help-control-wrap'))return;
    let hidden=!!target.hidden;
    if(!hidden&&typeof window.getComputedStyle==='function'){
      try{hidden=window.getComputedStyle(target).display==='none';}catch(_){}
    }
    wrapper.hidden=hidden;
  }
  // R70: staged DOM attachment, cancellable work, and no automatic opt-in on reload.
  let helpEnabled=false;
  let activeRoots=[];
  let activationEpoch=0;
  const activeObservers=new Map();
  const touchedRoots=new Set();
  const pendingAttach=new Map();
  function helpIconsEnabled(){return helpEnabled;}
  function detachHelpButtons(root){
    if(!root)return;
    const wrappers=[];
    if(root.nodeType===1&&root.classList&&root.classList.contains('tha-help-control-wrap'))wrappers.push(root);
    if(root.querySelectorAll)wrappers.push(...root.querySelectorAll('.tha-help-control-wrap'));
    wrappers.forEach(wrapper=>{
      const target=wrapper.querySelector('[data-help-id]');
      if(target&&wrapper.parentNode){wrapper.parentNode.insertBefore(target,wrapper);delete target.dataset.thaHelpWrapped;}
      wrapper.remove();
    });
  }
  function stopObservers(){
    activationEpoch++;
    activeObservers.forEach(observer=>observer.disconnect());
    activeObservers.clear();
    pendingAttach.forEach(timer=>clearTimeout(timer));
    pendingAttach.clear();
  }
  function attachOneHelpButton(target){
    if(!target||!target.isConnected||target.hasAttribute('data-tha-help-trigger'))return;
    const helpId=target.getAttribute('data-help-id'),entry=payload.entries[helpId];
    if(!entry)return;
    if(target.parentElement&&target.parentElement.classList.contains('tha-help-control-wrap'))return;
    if(target.dataset.thaHelpWrapped==='true')return;
    const parent=target.parentNode;if(!parent)return;
    const wrapper=document.createElement('span');wrapper.className='tha-help-control-wrap';
    wrapper.setAttribute('data-tha-help-wrap',helpId);
    parent.insertBefore(wrapper,target);wrapper.appendChild(target);
    target.dataset.thaHelpWrapped='true';
    const trigger=document.createElement('button');trigger.type='button';trigger.className='tha-help-trigger';
    trigger.setAttribute('data-tha-help-trigger','true');trigger.textContent='?';
    const isPersian=selectedLanguage()==='fa';
    trigger.setAttribute('aria-label',(isPersian?'راهنمای ':'Help for ')+(entry.label||helpId));
    trigger.title=(isPersian?'نمایش راهنمای ':'Open help for ')+(entry.label||helpId);
    trigger.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();openHelp(helpId);});
    wrapper.appendChild(trigger);
    syncHelpWrapper(target);
  }
  function queueAttach(root,epoch){
    if(!root||!helpEnabled||epoch!==activationEpoch||!root.isConnected||pendingAttach.has(root))return;
    let bindingIndex=0,targets=null,targetIndex=0;
    const run=()=>{
      pendingAttach.delete(root);
      if(!helpEnabled||epoch!==activationEpoch||!root.isConnected)return;
      // Limit selector work per task so the browser can paint and process input.
      let processed=0;
      while(bindingIndex<STATIC_BINDINGS.length&&processed<4){
        const [helpId,selector]=STATIC_BINDINGS[bindingIndex++];
        let matches=[];
        try{
          if(root.matches&&root.matches(selector))matches.push(root);
          if(root.querySelectorAll)matches.push(...root.querySelectorAll(selector));
        }catch(error){console.warn('[THA Help] Invalid selector for '+helpId,error);processed++;continue;}
        matches.forEach(element=>{
          const current=element.getAttribute('data-help-id');
          if(current&&current!==helpId){console.warn('[THA Help] Conflicting Help ID; not overwritten.',current,helpId);return;}
          element.setAttribute('data-help-id',helpId);
        });
        processed++;
      }
      if(bindingIndex<STATIC_BINDINGS.length){
        pendingAttach.set(root,setTimeout(run,0));return;
      }
      if(!targets){
        targets=[];
        if(root.matches&&root.matches('[data-help-id]'))targets.push(root);
        if(root.querySelectorAll)targets=targets.concat(Array.from(root.querySelectorAll('[data-help-id]')));
      }
      const end=Math.min(targetIndex+20,targets.length);
      for(;targetIndex<end;targetIndex++)attachOneHelpButton(targets[targetIndex]);
      if(targetIndex<targets.length){pendingAttach.set(root,setTimeout(run,0));return;}
      pendingAttach.delete(root);
    };
    pendingAttach.set(root,setTimeout(run,0));
  }
  function activateRoots(roots){
    activeRoots=[...new Set((roots||[]).filter(root=>root&&root.nodeType===1&&root.isConnected))];
    if(!helpEnabled)return;
    stopObservers();
    const epoch=activationEpoch;
    activeRoots.forEach(root=>{
      touchedRoots.add(root);
      if(typeof MutationObserver==='function'){
        const observer=new MutationObserver(records=>{
          const hasAppChanges=records.some(record=>Array.from(record.addedNodes||[]).some(node=>{
            if(node.nodeType!==1)return false;
            if(node.classList&&node.classList.contains('tha-help-control-wrap'))return false;
            if(node.classList&&node.classList.contains('tha-help-trigger'))return false;
            if(node.hasAttribute('data-help-id')&&node.parentElement&&node.parentElement.classList.contains('tha-help-control-wrap'))return false;
            return true;
          }));
          if(hasAppChanges&&helpEnabled&&epoch===activationEpoch)queueAttach(root,epoch);
        });
        observer.observe(root,{childList:true,subtree:true});
        activeObservers.set(root,observer);
      }
      queueAttach(root,epoch);
    });
  }
  function setHelpIconsEnabled(value){
    helpEnabled=!!value;
    try{window.localStorage.setItem('thaHelpIconsEnabled',helpEnabled?'true':'false');}catch(error){console.warn('[THA Help] Preference could not be saved.',error);}
    const control=document.getElementById('thaHelpIconsEnabled');
    if(control){control.checked=helpEnabled;control.disabled=false;control.removeAttribute('aria-disabled');}
    if(helpEnabled){activateRoots(activeRoots.length?activeRoots:[document.getElementById('appLauncher')]);}
    else{
      stopObservers();
      touchedRoots.forEach(detachHelpButtons);
      touchedRoots.clear();
    }
    return helpEnabled;
  }
  function wrapGlobal(name,after){
    const original=window[name];
    if(typeof original!=='function'||original.__thaHelpWrapped)return;
    const wrapped=function(){
      const args=Array.from(arguments),result=original.apply(this,args);
      if(result&&typeof result.then==='function')return result.then(value=>{after(args,value);return value;});
      after(args,result);return result;
    };
    wrapped.__thaHelpWrapped=true;
    window[name]=wrapped;
  }
  function initialise(){
    createInterface();
    const control=document.getElementById('thaHelpIconsEnabled');
    // Safety: a previously saved opt-in must never reactivate the global DOM scanner on page load.\n    helpEnabled=false;\n    try{window.localStorage.setItem('thaHelpIconsEnabled','false');}catch(_){}
    if(control){
      control.checked=helpEnabled;control.disabled=false;control.removeAttribute('aria-disabled');
      control.addEventListener('change',()=>setHelpIconsEnabled(control.checked));
    }
    wrapGlobal('show',args=>{
      const id=String(args[0]||'');
      activateRoots([document.querySelector('.accountancy-nav'),document.getElementById(id)]);
    });
    wrapGlobal('prPage',args=>{
      const name=String(args[0]||'');
      activateRoots([document.querySelector('#projectsApp .pr-sidebar'),document.getElementById('prPage-'+name)]);
    });
    wrapGlobal('ctShowSection',()=>activateRoots([document.getElementById('contractsApp')]));
    wrapGlobal('openAccountancy',()=>activateRoots([document.querySelector('.accountancy-nav'),document.querySelector('.panel.active')]));
    wrapGlobal('openProjectsApp',()=>activateRoots([document.querySelector('#projectsApp .pr-sidebar'),document.querySelector('#projectsApp .pr-page:not(.pr-hidden)')]));
    wrapGlobal('openContractsApp',()=>activateRoots([document.getElementById('contractsApp')]));
    wrapGlobal('returnToLauncher',()=>activateRoots([document.getElementById('appLauncher')]));
    wrapGlobal('closeProjectsApp',()=>activateRoots([document.getElementById('appLauncher')]));
    wrapGlobal('closeContractsApp',()=>activateRoots([document.getElementById('appLauncher')]));
    // Contextual Help remains off after every reload until the user explicitly enables it.
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initialise,{once:true});
  else initialise();
  window.THAHelpRuntime=Object.freeze({
    version:'R72',open:openHelp,openFullGuide,attach:activateRoots,setEnabled:setHelpIconsEnabled,isEnabled:helpIconsEnabled,
    getLastHelpId:()=>lastHelpId,getPublishableCount:()=>Object.keys(payload.entries).length
  });
})();