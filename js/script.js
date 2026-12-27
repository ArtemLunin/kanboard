'use strict';

const requestURL = 'backend.php',
	automatorURL = 'utils.php',
	requestURLTemplate = 'mop_admin.php',
    requestURLRender = 'mop_render.php',
	requestURLProject = "project_admin.php",
	requestURLMOR = "mor_admin.php",
    inputSelectorClass = 'input-edit';

let wikiURL = '', wikiLDAPAuth = 0;

let gPrimeElementID = 0,
    gActivityID = 0,
	gActivityName = '',
	gCounterMode = "",
    adminEnabled = 1,
    totalInputs = 0,
    changedInputs = 0,
	templateDip = 0,
	templateDDP = 0,
	// templateMop = 0;
	ogpaDDP = 100;

const groupsDDP = {
	"null": "DDP",
	"sde": "DDP_sde",
	"ipcore": "DDP_ipcore",
	"transport": "DDP_transport"
};

const groupsName = {
	"DDP_ipcore": "IP Core",
	"DDP_transport": "Transport Operations",
	"DDP_sde": "RHSI and Service Delivery Environment"
}

/** 
* @typedef {Object} subGroups
* @property {string} 'tPre-DDP' - group
* @property {string} 'sPre-DDP' - group
* @property {string} 'cPre-DDP' - group
*/
const subGroups = {
	"tPre-DDP": {
		"section": "ddp",
		"groupName": "transport"
	},
	"sPre-DDP": {
		"section": "ddp",
		"groupName": "sde"
	},
	"cPre-DDP": {
		"section": "ddp",
		"groupName": "ipcore"
	},
	"templatetDDP": {
		"section": "templatetDDP",
		"groupName": "transport",
		"pageName": "tPre-DDP Template",
	},
	"templatecDDP": {
		"section": "templatecDDP",
		"groupName": "ipcore",
		"pageName": "cPre-DDP Template",
	},
	"templatesDDP": {
		"section": "templatesDDP",
		"groupName": "sde",
		"pageName": "sPre-DDP Template",
	},
	"tMOR": {
		"section": "mor",
		"groupName": "transport"
	},
	"sMOR": {
		"section": "mor",
		"groupName": "sde"
	},
	"cMOR": {
		"section": "mor",
		"groupName": "ipcore"
	},
	"tdip": {
		"section": "tdip",
		"groupName": "transport",
		"pageName": "tZTM",
	},
	"dip": {
		"section": "dip",
		"groupName": "sde",
		"pageName": "sZTM",
	},
	"cdip": {
		"section": "cdip",
		"groupName": "ipcore",
		"pageName": "cZTM",
	},
	"templatetDIP": {
		"section": "templatetDIP",
		"groupName": "transport",
		"pageName": "tZTM Template",
	},
	"templatecDIP": {
		"section": "templatecDIP",
		"groupName": "ipcore",
		"pageName": "cZTM Template",
	},
	"templateDIP": {
		"section": "templateDIP",
		"groupName": "sde",
		"pageName": "sZTM Template",
	},
}

const filesDDP = ["diagram_hl", "diagram_sl", "diagram_hw", "floor_plan", "edsFile", "basicMopFile", "rack_layout"];
const filesDIP = ["diagram"];

const hardCodeDesign = {
	'Add/Change/Remove Roaming': 'js-eFCR-view',
	'Add/Change/Remove': 'js-eFCR2-view',
	'Capacity Upgrade': 'js-cSDEPingTest-view',
};
const sectionChildren = {
	'SDE': {
		'Roaming FCR': 
		[
			'Firewall',
			'Add/Change/Remove Roaming',
			'fcr'
		],
		'eFCR': [
			'Firewall',
			'Add/Change/Remove',
			'efcr',
		],
	},
	'cSDEPingtest': [
		'AGW / DGW',
		'Ping Test',
		'pingtest',
	],
	'cSDEBundle': [
		'AGW / DGW',
		'Bundle',
		'bundle',
	],
};

const documentProperties = {
	'cSDEPingtest': {
		title: 'cSDE Ping Test',
		csde_type: 'pingtest',
	},
	'cSDEBundle': {
		title: 'cSDE Bundle',
		csde_type: 'bundle',
	},
	csde_type: 'pingtest',
	legend: 'cSDE Ping Test',
};

//for project
const cTemplateGroups = {
	'SDE': 0,
	'IP Core': 1,
	'Transport': 3,
};
const sde_ztm_name = 'sZTM',
	ipcore_ztm_name = 'cZTM',
	transport_ztm_name = 'tZTM';
cTemplateGroups[sde_ztm_name] = 0;
cTemplateGroups[ipcore_ztm_name] = 1;
cTemplateGroups[transport_ztm_name] = 3;
// cTemplateGroups['sPre-DDP'] = ogpaDDP;


const fieldsMultirows = [];


const projectActivitiesList = [];
// let currentProjectReadyStatus = 0;
const projectDocsList = [];


let cTemplate = 0, tTemplate = 0, ddpTemplate = 0;
let projectsMode = 0, activityProjectID = 0, activityGroupID = 0, activityInProjects = '0', projectFileNumber = 0;
let projectGroupName = '';
let resetProject = false;
const subMenuClass = 'children-menu';
//mor
let gProjectNumber = 0,
	gSiteCode = 0;

const entityMap = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
  '/': '&#x2F;',
  '`': '&#x60;',
  '=': '&#x3D;'
};

const sections = [
	'user',
	'main',
	'status',
	'excel',
	'statistics',
	'automator',
	'services',
	'template',
	'mop',
	'ctemplate',
	'cmop',
	'ttemplate',
	'tmop',
	// 'template DIP',
	// 'dip',
	// 'template cDIP',
	// 'cdip',
	// 'template tDIP',
	// 'tdip',
	'capacity',
	'cSDEPingtest',
	'cSDEBundle',
	'inventory',
	'projects',
	'mor',
	// 'documentation',
	'sde',
	'ipcore',
	'transport',
	'action',
];


const defaultUserRights = [];
const ProjectUsersList = [];
const groupsUsersList = [];
const groupsListInProjects = [];
const groupsIdxInProjects = [];

sections.forEach((item, idx) => {
	defaultUserRights[idx] = `<td data-${item}>&nbsp</td>`;
});

const textCreatorHeader = 'Submitted by:';
const textOTLHeader = 'OTL:';

const startDocumentTitle = document.title;
let currentHash = location.hash.substring(1);

let fileAttach;
let pageStatus = 0, fileDeleted = 0, totalWaits = 0, periodDays = 0;
let currentUser = '';
let previousElem = null;
let no_virt = 1;

let dayStartExcel, dayEndExcel = 0;

const table_statistics_selector = 'table_statistics',
	exportStatistics_selector = 'exportStatistics',
	devicesMosaic_selector = 'devicesMosaic',
	exportMosaic_selector = 'exportMosaic';

const table_excel_selector = 'table_excel';
const exportExcel_selector = 'exportExcel';
const mosaicTableSelector = 'mosaic-table-row';
const inventoryTableSelector = 'inventory-table-row';

const excelDataArray = [];

const selectCnange = new Event('change');

const errorMsg = document.createElement('div');
errorMsg.textContent = 'Username or password is incorrect';

let filesTemplate, xls_files;

//documentation section
let savedPageName = 'New Page',
	page_id = '0';

const inventoryTagsSet = new Set();
let inventoryMode = 0, efcrMode = 0;

// common functions
// for sort in ORDER DESC by default
const byField = (field, asc = false) => {
	let min = -1, max = 1;
	if (asc) {
		min = 1; max = -1;
	}
	return (a, b) => a[field] > b[field] ? min : max;
};

const timestampToDate = (timestampValue, timeOut = true) => {
	if(!timestampValue) {
		return '';
	}
  const a = new Date(timestampValue * 1000);
  const months = ['01','02','03','04','05','06','07','08','09','10','11','12'];
  let dateOut = `${a.getFullYear()}-${months[a.getMonth()]}-${addZero(a.getDate())}`;
  if(timeOut) {
	dateOut = `${dateOut} ${addZero(a.getHours())}:${addZero(a.getMinutes())}:${addZero(a.getSeconds())}`;
  }
  return dateOut;
}

const timestampToTime = (timestampValue) => {
	if(!timestampValue) {
		return '';
	}
	const a = new Date(timestampValue * 1000);
	return `${addZero(a.getHours())}:${addZero(a.getMinutes())}`;
};

const dateToTimestamp = date_str => {
	const date = new Date(date_str);
	const ts = date.valueOf() / 1000;
	if (!isNaN(ts)) {
		return ts;
	}
	return 0;
};

const datetimeToUSDate = (datetime_str = null) => {
	let dateObject;
	if (datetime_str) {
		dateObject = new Date(datetime_str);
	} else {
		dateObject = new Date();
	}
	const options = {
		year: 'numeric',
		month: 'short',
		day: 'numeric'
	};
	return dateObject.toLocaleDateString('en-US', options);
};

const datetimeToCaDate = () => {
	const dateObject = new Date();
	return dateObject.toISOString().split('T')[0];
};

function tsPeriodDays (periodDays) {
	const today = new Date(), prevDay = new Date();
	let dayStart = 0, dayEnd = 0;
	const currTime = today.getTime();
	if (periodDays == 7 || periodDays == 14) {
		const dayOfWeek = today.getDay();
		prevDay.setTime(currTime - dayOfWeek * 24 * 3600 * 1000);
		today.setTime(currTime + (periodDays - dayOfWeek - 1) * 24 * 3600 * 1000);
	} else if (periodDays == 31 || periodDays == 62) {
		prevDay.setDate(1);
		today.setMonth(today.getMonth() + 1 * (periodDays / 31), 0);
	} else if (periodDays == 365) {
		prevDay.setMonth(0, 1);
		today.setMonth(12, 31);
	} else {
		prevDay.setDate(prevDay.getDate() - periodDays);
		if (periodDays < 0)
		{
			today.setDate(today.getDate() - periodDays);
		}
	}
	dayStart = new Date(prevDay.getFullYear(), prevDay.getMonth(), prevDay.getDate(), 0, 0, 0);
	dayEnd = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59);
	return {
		dayStart: dayStart.getTime() / 1000,
		dayEnd: dayEnd.getTime() / 1000,
	}
}

const hideTask = ({date_started, dayStart, dayEnd, hideTaskNoDate}) => {
	let hideTaskClass = 'dt-row-none';
	if(!(date_started || hideTaskNoDate) || (date_started > dayStart && date_started < dayEnd)) {
		hideTaskClass = 'not-used';
	}
	return hideTaskClass;
};

const cr2spaces = data_str => {
	return String(data_str).replace(/\n/g, '  ');
};

const spaces2cr = data_str => {
	return String(data_str).replace(/\s\s/g, '\n');
};

const cr2br = data_str => {
	return String(data_str).replace(/\n/g, '<br>');
};

const addZero = i => {
	if(i < 10) {
    i = "0" + i;
  }
  return i;
};

const getField = (fieldsObj, fieldName, defaultValue) => {
	let fieldValue = defaultValue;
	if (!!fieldsObj[fieldName]) {
		fieldValue = fieldsObj[fieldName];
	}
	return fieldValue;
};

const escapeHTML = (string) => {
	return String(string).replace(/[&<>"'`=\/]/g, (s) => entityMap[s]);
};

function b64EncodeUnicode(str) {
    return btoa(encodeURIComponent(str).replace(/%([0-9A-F]{2})/g,
        function toSolidBytes(match, p1) {
            return String.fromCharCode('0x' + p1);
    }));
}

function b64DecodeUnicode(str) {
    return decodeURIComponent(atob(str).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
}

const capitalize = (string) => string.charAt(0).toUpperCase() + string.slice(1);

function downloadFile(dataurl) {
  const link = document.createElement("a");
  link.href = `data:text/plain;charset=utf-8, ${encodeURIComponent(dataurl)}`;
  link.click();
  link.remove();
}

window.addEventListener('DOMContentLoaded', () => {
	const menu = document.querySelector('.menu ul'),
		section = document.querySelectorAll('.section');
	const loginForm = document.querySelector('#login-form'),
		newUserForm = document.querySelector('#new-user-form'),
		cacheForm = document.querySelector('#cache_form'),
		btnAddUser = document.querySelector('#btnAddUser'),
		groupsList = document.querySelector('#groups-list'),
		groupUsers = document.querySelector('#group-users'),
		allUsers = document.querySelector('#all-users'),
		addUserGroup = document.querySelector('#addUserGroup'),
		removeUserFromGroup = document.querySelector('#deleteUserGroup'),
		newUsernameInput = document.querySelector('#newUsername'),
		newPasswordInput = document.querySelector('#newPassword'),
		rightsUserName = document.querySelector('#rightsUserName'),
		rightsForm = document.querySelector('#rights-form');
	// projects elements
	const groupsListProjects = document.querySelector('#group-project'),
		btnGroupAppend = document.querySelector('.js-group-append'),
		btnGroupRemove = document.querySelector('.js-group-remove'),
		// btnGroupUp = document.querySelector('.js-group-up'),
		// btnGroupDown = document.querySelector('.js-group-down'),
		projectNumberActivity = document.querySelector('#projectNumber'),
		projectNameActivity = document.querySelector('#projectName'),
		projectNumber = document.querySelector('#projectNumberVal'),
		projectName = document.querySelector('#projectNameVal'),
		projectText = document.querySelector('#projectTextVal'),
		// projectsList = document.querySelector('#projects-list'),
		projectsFullList = document.querySelector('#projects-full-list'),
		projectsActivityArea = document.querySelector('#projects-activity-area'),
		formNewProject = document.querySelector('#formNewProject'),
		inputProjectID = document.querySelector('#input_project_id'),
		jsBackProjects = document.querySelector('.js-back-projects'),
		activeProjects = document.querySelector('#active_projects'),
		projectBriefData = document.querySelector('.project-brief-data'),
		// inputProjectStatus = document.querySelector('#input_project_status'),
		// inputGroupID = document.querySelector('#input_group_id'),	
		projectSubmit = document.querySelector('#projectSubmit'),
		btnProjectRemove = document.querySelector('#projectRemove'),
		projectGroups = document.querySelector('#project-groups');
		const dateInput = document.querySelector('#dateInput');
		const $wrapper = $('#calendarWrapper');
  		const $calendar = $('#calendar');
		const $ddpWrapper = $('#ddpCalendarWrapper');
  		const $ddpCalendar = $('#ddpCalendar');
	const formsAuth = document.querySelectorAll('.form-auth');
	// main elements
	const ticketsContainer = document.querySelector('.tickets-container'),
		btnUpdateTask = document.querySelector('.btn-update-task'),
		btnAddTask = document.querySelector('.btn-add-task'),
		btnCreateTaskFile = document.querySelector('#attachFile'),
		ticketProjectName = document.querySelector('#inputProject'),
		ticketTitle = document.querySelector('.ticket-title'),
		ticketCreator = document.querySelector('.ticket-creator'),
		ticketDescription = document.querySelector('.ticket-description'),
		ticketOTL = document.querySelector('.ticket-OTL'),
		attachmentsContainer = document.querySelector('.attachments-container'),
		attachmentsArea = document.querySelector('.attachments-area'),
		btnClearSettings = document.querySelector('.btn-clear-settings'),
		formNewTask = document.querySelector('#formNewTask'),
		mainForm = document.querySelector('#mainForm'),
		containerError = document.querySelector('.container-error'),
		usersList = document.querySelector('.users-list'),
		tableUsers = document.querySelector('.table-users'),
		taskMain_id = document.querySelector('#task_id'),
		setRightsContainer = document.querySelector('.set-rights'),
		tokensContainer = document.querySelector('.documentation-tokens');
	// excel elements
	const ticketExcelForm = document.querySelector('#ticketExcelForm'),
		holdStatus = document.querySelector('#holdStatus'),
		ticketDescriptionExcel = document.querySelector('#ticketDescriptionExcel'),
		btnUpdateTaskExcel = document.querySelector('.btn-update-task-excel'),
		btnAddTaskExcel = document.querySelector('.btn-add-task-excel'),
		tableExcel = document.querySelector('.table-excel'),
		btnRemove = document.querySelector('.btn-remove'),
		inputName = document.querySelector('#inputName'),
		inputDate = document.querySelector('#inputDate'),
		inputTime = document.querySelector('#inputTime'),
		inputTitle = document.querySelector('#inputTitle'),
		ticketCreatorExcel = document.querySelector('#creatorExcel'),
		// ticketOTLExcel = document.querySelector('#OTLExcel'),
		inputStatus =  document.querySelector('#inputStatus'),
		ticketTitleExcel = document.querySelector('.ticket-title-excel'),
		ticketProjectNameExcel = document.querySelector('#inputProjectExcel'),
		taskExcel_id = document.querySelector('#taskExcel_id'),
		btnCreateTaskFileExcel= document.querySelector('#attachFileExcel'),
		attachmentsContainerExcel = document.querySelector('.attachments-container-excel');
	// request elements
	const formNewTaskStatus = document.querySelector('#formNewTaskStatus'),
		btnUpdateTaskStatus = document.querySelector('.btn-update-task-status'),
		btnAddTaskStatus = document.querySelector('.btn-add-task-status'),
		ticketDescriptionStatus = document.querySelector('#ticketDescriptionStatus'),
		btnCreateTaskFileStatus = document.querySelector('#attachFileStatus'),
		attachmentsContainerStatus = document.querySelector('.attachments-container-status'),
		ticketProjectNameStatus = document.querySelector('#inputProjectStatus'),
		inputGroupRequest = document.querySelector('#inputGroupRequest'),
		taskStatus_id = document.querySelector('#taskStatus_id'),
		attachmentsAreaStatus = document.querySelector('.attachments-area-status'),
		tableStatus = document.querySelector('.table-request'),
		ticketCreatorStatus = document.querySelector('#creatorStatus'),
		// creatorApply = document.querySelector('#creatorApply'),
		ticketOTLStatus = document.querySelector('#OTLStatus');
	// statistics elements

	// automator elements
	const listDevices = document.querySelector('#listDevices'),
		listTemplates = document.querySelector('#uploadedTemplates'),
		formTeplateUpload = document.querySelector('#formTeplateUpload'),
		formDevicesUpload=document.querySelector('#formDevicesUpload'),
		errorMsgAutomator = document.querySelector('#upload_error'),
		errorMsgDevices = document.querySelector('#upload_devices_error'),
		modalCommand = document.querySelector('#btnDialogModal'),
		btnDevicesSelect = document.querySelector('#buttonDevicesSelect');
	// mosaic elements
	const mainContainer = document.querySelector('.main-mosaic-container'),
		modifyContainer = mainContainer.querySelector('.modify-mosaic-container'),
		mosaicForm = modifyContainer.querySelector('#mosaicForm'),
		mosaicFormLoadData = document.querySelector('#mosaicFormLoadData'),
		// dividerArrow = mainContainer.querySelector('.divider-arrow'),
		devicesAllBody = mainContainer.querySelector('.devices-all-body'),
		titleDialogModal = document.querySelector('#titleDialogModal'),
		questionDialogModal = document.querySelector('#questionDialogModal'),
		loadExcelData = document.querySelector('#loadExcelData'),
		btnClearData = document.querySelector('#btnClearData'),
		// triangle = document.querySelector('.triangle'),
		// btnApplySettings = document.querySelector('.btn-apply-settings'),
		btnDialogModal = document.querySelector('#btnDialogModal');
	// documentation elements
	const pageNameEdit = document.querySelector('.page-name-edit'),
		newAttachment = document.querySelector('.btn_new-attachment'),
		bookAttachmentsList = document.querySelector('.attachments-list'),
		formAddAttachment = document.querySelector('#formAddAttachment'),
		formSearch = document.querySelector('#formSearch'),
		booksList = document.querySelector('.books-list'),
		pagesList = document.querySelector('.pages-list'),
		booksDiv = document.querySelector('.books'),
		pagesDiv = document.querySelector('.pages'),
		newPage = document.querySelector('.btn_new-page'),
		newBook = document.querySelector('.btn_new-book'),
		showBooksDiv = document.querySelector('.show-books'),
		showBooks = document.querySelector('.btn_show-books'),
		pagesTitle = pagesDiv.querySelector('h2'),
		searchContainer = document.querySelector('.search-result');

	const formReset = document.querySelector('#formReset'),
        formSubmit = document.querySelector('#formSubmit'),
        ddpFormSubmit = document.querySelector('#ddpFormSubmit'),
        ddpFormReset = document.querySelector('#ddpFormReset'),
        formSave = document.querySelector('#formSave'),
        ddpFormSave = document.querySelector('#ddpFormSave'),
        formAdmin = document.querySelector('#formAdmin'),
        formAdminDDP = document.querySelector('#formAdminDDP'),
        formFields = document.querySelector('#formFields'),
        formFieldsDDP = document.querySelector('#formFieldsDDP'),
        ddpGroupID = document.querySelector('#ddpGroupID'),
        ddpProjectID = document.querySelector('#ddpProjectID'),
        ddpProjectDate = document.querySelector('#ddpProjectDate'),
        adminViewElems = document.querySelectorAll('.admin-view'),
        btnNewPrimeElem = document.querySelector('#btnNewPrimeElem'),
        btnEditPrimeElem = document.querySelector('#btnEditPrimeElem'),
        btnDelPrimeElement = document.querySelector('#btnDelPrimeElem'),
        btnNewActivity = document.querySelector('#btnNewActivity'),
        btnNewActivityDDP = document.querySelector('#btnNewActivityDDP'),
        btnEditActivity = document.querySelector('#btnEditActivity'),
        btnEditActivityDDP = document.querySelector('#btnEditActivityDDP'),
        btnDelActivity = document.querySelector('#btnDelActivity'),
        btnDelActivityDDP = document.querySelector('#btnDelActivityDDP'),
        newPrimeElem = document.querySelector('#newPrimeElement'),
        newActivity = document.querySelector('#newActivity'),
        newActivityDDP = document.querySelector('#newActivityDDP'),
        selActivity = document.querySelector('#activity'),
        selActivityDDP = document.querySelector('#activityDDP'),
        selGroupsDDP = document.querySelector('#groupsDDP'),
        selPrimeElement = document.querySelector('#primeElement'),
        divCounter = document.querySelector('.counter-pb'),
		renderMopDiv = document.querySelector('#render_mop'),
		renderDDPDiv = document.querySelector('#render_ddp'),
		renderMorDiv = document.querySelector('#render_mor'),
		ddpProjectNumber = document.querySelector('#ddpProjectNumber'),
		ddpProjectName = document.querySelector('#ddpProjectName'),
		docTitle = document.querySelector('#docTitle'),
        showAll = document.querySelector('#showAll'),
        showAllDDP = document.querySelector('#showAllDDP'),
		efcrFields = document.querySelector('#efcrFields'),
		comboSelect = document.querySelectorAll('.combo-select'),
		btnsCeilAreaAppend = document.querySelectorAll('.js-ceil-area-append'),
		// btnsCeilAreaClone = document.querySelectorAll('.js-ceil-area-clone'),
		btnsCeilAreaRemove = document.querySelectorAll('.js-ceil-area-remove'),
		exportDownload = document.querySelector('.js-export-download'),
		impactedNCT = document.querySelector('#impactedNCT'),
		cSDEType = document.querySelector('#cSDEType'),
		visibleSuperOnly = document.querySelectorAll('.js-superOnly');
		// aExport = document.querySelector('#a_export'),
		// aImport = document.querySelector('#importFileJSON');

		// inventory elements
	const tableInventory = document.querySelector('#table-inventory'),
		inventoryFormLoadData = document.querySelector('#inventoryFormLoadData'),
		tableParts = document.querySelector('#table-parts'),
		tableTags = document.querySelector('#table-tags'),
		// bntNewChassis = document.querySelector('#table-tags'),
		inventoryTags = document.querySelector('.inventory-tags'),
		loadInventory = document.querySelector('#loadInventory'),
		inventoryComments = document.querySelector('#inventoryComments'),
		formInventoryComments = document.querySelector('#form_inventory_comments'),
		commentsText = document.querySelector('#commentsText'),
		btnCommentsModal = document.querySelector('#btnCommentsModal'),
		tInventory = document.querySelector('.t-inventory');

	const formEFCR = document.querySelector('#form-efcr'),
		formEFCRExport = document.querySelector('#form-efcrExport'),
		loadEFCR = document.querySelector('#loadEFCR');
		// tEFCR = document.querySelector('.t-efcr');

		//mor elements
	const morCollectPartsSelector = 'morCollectParts';
	const formMor = document.querySelector('#formMor'),
		morSite = document.querySelector('#mor_site'),
		morSend = document.querySelector('#morSend'),
		morSave = document.querySelector('#morSave'),
		morSubmit = document.querySelector('#morSubmit'),
		morReset = document.querySelector('#morReset'),
		saveMor = document.querySelector('#saveMOR'),
		// addMORToProject = document.querySelector('#addMORToProject'),
		morCA = document.querySelector('#mor_ca'),
		morCAList = document.querySelector('.mor-ca-list'),
		mor_ProjectName = document.querySelector('#mor_project_name'),
		morProjectNum = document.querySelector('#morProjectNum'),
		morApprovingMgr = document.querySelector('#mor_approving_mgr'),
		// mor_project_contact = formMor.querySelector('#mor_project_contact'),
		morTable = document.querySelector('#mor_table'),
		tbodyMorTable = morTable.querySelector('TBODY'),
		morDateSubmitted = document.querySelector('#mor_date'),
		morAddRow = document.querySelector('#js_mor_row_append'),
		morDelRow = document.querySelector('#js_mor_row_remove'),
		mor_requestor = document.querySelector('#mor_requestor'),
		morCollectParts = document.querySelector(`#${morCollectPartsSelector}`),
		// selMorGroup = document.querySelector('#morGroup');
		morGroupID = document.querySelector('#morGroupID');
		const morInnerBody = document.querySelector('table.mor-inner>tbody'),
		morForOthers = document.querySelector('#morForOthers'),
		morForRelease = document.querySelector('#morForRelease'),
		morSelector = document.querySelector('#mor_type');
		const morForReleaseFlag = document.querySelector('#morForReleaseFlag');
		const uploadsMor = document.querySelector('.uploads-mor');
		const loadExcelCA = document.querySelector('#loadExcelCA'),
		loadExcelRCPC = document.querySelector('#loadExcelRCPC'),
		loadExcelSite = document.querySelector('#loadExcelSite');
		const clearCA = document.querySelector('#clearCA'),
		clearRCPC = document.querySelector('#clearRCPC'),
		clearSite = document.querySelector('#clearSite');
		const uploadMORLoadData = document.querySelector('#uploadMORLoadData'),
		morType = document.querySelector('#morType');
		let siteTable = [], caTable = [], rcpcTable = [];

	const bundleLink = document.querySelector('.bundle-link');

	btnNewActivity.dataset.prime_elem_id = 0;
	btnNewActivityDDP.dataset.prime_elem_id = 0;


	let showMosaicEditItems = localStorage.getItem('showMosaicEditItems');
	if (!showMosaicEditItems) {
		showMosaicEditItems = '0';
	}

	const displayMOPElements = (adminView = false) => {
		formSubmit.dataset.projectDownload = '0';
		adminEnabled = adminView;
		if (adminView) {
			adminViewElems.forEach((elem) => {
				if (!elem.classList.contains('js-superOnly') || 
				(currentUser === 'super' && elem.classList.contains('js-superOnly'))) {
					setAvailFormElements(elem, false);
				}
			});
			formSubmit.innerText = 'Apply';
		} else {
			adminViewElems.forEach((elem) => {
				setAvailFormElements(elem, true);
			});
			formSubmit.innerText = 'Create';
		}
	};

	const displayDDPElements = (adminView = false) => {
		adminEnabled = adminView;
		if (adminView) {
			adminViewElems.forEach((elem) => {
				if (!elem.classList.contains('js-superOnly') || 
				(currentUser === 'super' && elem.classList.contains('js-superOnly'))) {
					setAvailFormElements(elem, false);
				}
			});
			ddpFormSubmit.innerText = 'Apply';
		} else {
			adminViewElems.forEach((elem) => {
				setAvailFormElements(elem, true);
			});
			ddpFormSubmit.innerText = 'Create';
		}
	};


	const periodChange = (e, buttonApi, dataTable, node, config) => {
		const target = buttonApi.nodes()[0];
		const periodSelect = buttonApi.container()[0];

		if (target.classList.contains('btn') && !target.classList.contains('hideNoDate')) {
		
			let hideNoData = false;
			for (const item of periodSelect.children)
			{
				if (item.tagName === 'BUTTON') {
					if (item.dataset['hideNoDate'] == '1') {
						hideNoData = true;
					} else {
						item.classList.remove('btn-primary');
						item.classList.add('btn-secondary');
					}
				}
			}
			target.classList.remove('btn-secondary');
			target.classList.add('btn-primary');
			periodDays = parseInt(target.dataset['days'], 10);
			if (isNaN(periodDays) || periodDays > 365 || periodDays < -1) {
				periodDays = 0;
			}

			refreshBoardTable(hideNoData);
			
		}
	};

	const dataTableStatistics = $(`#${table_statistics_selector}`)
		.on('init.dt', function () {
				const btnExcel = document.querySelector(`.native-excel`);
				const img = document.createElement('img');
				img.src = 'img/file-excel.svg';
				img.classList.add("icon-excel");
				btnExcel.append(img);
		})
		.DataTable({
			dom: '<"statistics-menu"Bft>',
			buttons: 
			{
				dom: {
					container: {
						tag: 'div',
						className: 'statistics-buttons'
					},
					button: {
						tag: 'button',
						className: [
							'btn', 'btn-sm'
						]
					},
					buttonLiner: {
						tag: null
					}

				},
				buttons: [
					{
						extend: "excel",
						text: '',
						title: null,
						className: 'native-excel',
						filename: '* Statistics Export',
						tag: 'a',
						exportOptions: {
							columns: '.exportable'
						}
					}
				]
			},
			"autoWidth": false,
			columns:
			[
				{ "width": "10%" },
				{ "width": "10%" },
				{ "width": "10%" },
				{ "width": "55%" },
				{ "width": "10%" },
				{ "width": "5%" },
			],
			columnDefs: [
				{ orderable: false, "targets": [2, 3, 5] },
			],
			order: [
				[1, 'desc'],
				[0, 'asc'],
			],
			paging: false,
			searching: true,
			stripeClasses :[],
		});

	const dataTableExcel = $(`#${table_excel_selector}`)
		.on('init.dt', function () {
			const btnExcel = document.querySelector(`#${exportExcel_selector}`);
			btnExcel.className = "";
			const img = document.createElement('img');
			img.src = 'img/file-excel.svg';
			img.classList.add("icon-excel");
			btnExcel.append(img);
		})
		.DataTable({
		dom: '<"excel-menu"Bft>',
		buttons: 
		{
			dom: {
				container: {
					tag: 'div',
					className: 'period-select'
				},
				button: {
					tag: 'button',
					className: [
						'btn', 'btn-sm'
					]
				},
				buttonLiner: {
					tag: null
				}

			},
			buttons: [
				{
					text: '-1D',
					action: function (e, dt, node, config) {
					},
					attr: {
						'data-days': '1'
					},
					className: 'btn-secondary',
				},
				{
					text: 'Today',paging: false,
					searching: true,
					info: false,
					action: function (e, dt, node, config) {
					},
					attr: {
						'data-days': '0'
					},
					className: 'btn-primary',
				},
				{
					text: '+1D',
					action: function (e, dt, node, config) {
					},
					attr: {
						'data-days': '-1'
					},
					className: 'btn-secondary',
				},
				{
					text: 'Week',
					action: function (e, dt, node, config) {
					},
					attr: {
						'data-days': '7'
					},
					className: 'btn-secondary',
				},
				{
					text: '2 Weeks',
					action: function (e, dt, node, config) {
					},
					attr: {
						'data-days': '14'
					},
					className: 'user-none btn-secondary',
				},
				{
					text: 'Month',
					action: function (e, dt, node, config) {
					},
					attr: {
						'data-days': '31'
					},
					className: 'user-none btn-secondary',
				},
				{
					text: '2 Months',
					action: function (e, dt, node, config) {
					},
					attr: {
						'data-days': '62'
					},
					className: 'user-none btn-secondary',
				},
				{
					text: 'YTD',
					action: function (e, dt, node, config) {
					},
					attr: {
						'data-days': '365'
					},
					className: 'user-none btn-secondary',
				},
				{
					text: 'Date',
					action: function (e, dt, node, config) {
						const target = node[0];
						let hideNoDate = false;
						if (target.classList.contains('btn-secondary')) {
							target.classList.remove('btn-secondary');
							target.classList.add('btn-warning');
							target.dataset['hideNoDate'] = '1';
							hideNoDate = true;
						} else {
							target.classList.add('btn-secondary');
							target.classList.remove('btn-warning');
							target.dataset['hideNoDate'] = '0';
						}
						refreshBoardTable(hideNoDate);
					},
					attr: {
						id: 'hideNoDate'
					},
					className: 'hideNoDate btn-secondary',
				},
				{
					extend: "excel",
					text: '',
					title: null,
					filename: '* Excel Export',
					attr: {
						title: 'Export to Excel',
						id: exportExcel_selector
					},
					tag: 'a',
					exportOptions: {
						columns: '.exportable'
					}
				}
			]
		},
		"autoWidth": false,
		columns:
		[
			{ "width": "5%" },
			{ "width": "10%" },
			null, 
			{ "width": "45%" }, 
			{ "width": "10%" }, 
			{ "width": "5%" }, 
			{ "width": "5%" }, 
			{ "width": "5%" }, 
			{ "width": "3%" }, { "width": "3%" },
		],
		"columnDefs": [
			{ "orderable": false, "targets": [3, 4, 5, 6, 7, 8, 9] },
			{
				targets: -1,
				className: 'dt-head-left'
			},
		],
		"order": [
			[0, 'asc'],
			[1, 'asc'],
			[2, 'asc']
		],
		paging: false,
		searching: true,
		info: false,
		stripeClasses :[],
	})
	.on('buttons-action', periodChange);

	const mosaicTable = new DataTable(`#${devicesMosaic_selector}`, {
        ajax: {
            url: 'backend.php',
            data: function (d) {
                d.env = 'services';
			    d.call = 'doGetDevicesAll';
				d.no_virt = no_virt;
            }
        },
		dom: '<"mosaic-menu"B<"table-controls"plfr>ti>',
        columns: [							
            { data: 'node', "name": "name", render: function (data, type, row, meta) {
                return `<span class="name-text">${data}</span>`;
            }, "width": "8%" },
            { data: 'interface', "name": "port", "width": "8%" },
            { data: 'description', "name": "descr", "width": "35%" },
            { data: 'platform', "name": "platform", render: function (data, type, row, meta) {
                return `<span class="name-text editable" data-name="platform" data-value="${data}">${data}</span>`;
            }, "width": "8%" },
            { data: 'tag', "name": "tags", render: function (data, type, row, meta) {
                return `<span class="name-text editable" data-name="tags" data-value="${data}">${data}</span>`;
            }, "width": "9%"},
            { data: 'group', "name": "group_name", render: function (data, type, row, meta) {
                return `<span class="name-text editable" data-name="group" data-value="${data}">${data}</span>`;
            }, "width": "10%" },
            { data: 'owner', "name": "manager", render: function (data, type, row, meta) {
                return `<span class="name-text editable" data-name="owner" data-value="${data}">${data}</span>`;
            }, "width": "10%" },
            { data: 'note', "searchable": false, "orderable": false,
				render: function (data, type, row, meta) {
                return `<span class="name-text editable" data-name="comments" data-value="${data}">${data}</span>`;
            }, "width": "7%" },
            { data: null , "searchable": false, "orderable": false,
				defaultContent: `
                <div class="action-buttons justify-content-center d-block d-xl-flex">
                    <a href="#" data-locked='1'>
                        <img class="icon-edit icon-edit-sm" data-edit src="img/edit.svg">
                        <img class="icon icon-edit-sm hidden" data-undo src="img/undo.svg" title="Undo">
                        <img class="icon icon-edit-sm hidden" data-done src="img/done.svg" title="Done">
                        <img class="icon icon-edit-sm hidden" data-lock src="img/lock.svg" title="Switch to All">
                        <img class="icon icon-edit-sm hidden" data-open src="img/lock_open.svg" title="Switch to one">
                    </a>
                    <a href="#"><img class="icon-delete icon-delete-sm" src="img/delete.svg"></a>
                </div>`,
            "width": "10%" },
        ],
		buttons: 
			{
				dom: {
					container: {
						tag: 'div',
						className: 'mosaic-buttons'
					},
					button: {
						tag: 'button',
						className: []
					},
					buttonLiner: {
						tag: null
					}

				},
				buttons: [
				{
					extend: "excel",
					text: 'Export Data',
					title: null,
					className: 'mosaic-excel btn-devices btn-devices-export',
					filename: '* Export',
					attr: {
						title: 'Export to Excel',
						id: exportMosaic_selector
					},
					tag: 'a',
					exportOptions: {
						// columns: '.exportable'
						columns: [0, 1, 2, 3, 5, 6, 7],
					}
				},
				{
					tag: 'label',
					text: 'Import Data',
					className: 'btn-devices',
					attr: {
						for: 'loadExcelData',
						id: 'btnLoadExcelData',
					},
					action: function (e, dt, node, config) {
						const target = e.target;
						document.querySelector(`#${target.getAttribute('for')}`).click();
					}
				},
				{
					tag: 'label',
					className: 'switch switch-services',
					collectionLayout: 'fixed',
					text: '<input type="checkbox" id="virt"><span class="slider round"></span>',
					action: function (e, dt, node, config) {
						const target = e.target;
						const virt = target.closest('label').querySelector('#virt');
						if (virt.checked == true) {
							virt.checked = false;
							no_virt = 1;
						} else {
							virt.checked = true;
							no_virt = 0;
						}
						mosaicTable.ajax.reload();
					}
				},
				{
					tag: 'span',
					text: ' Virtual int',
				}
			]
		},
        lengthMenu: [[100, 200, -1],[100, 200, "All"]],
        pageLength: 100,
        processing: true,
        serverSide: true,
        serverMethod: "POST",
        search: {
            return: true
        },
		autoWidth: false,
    });

	const createInventoryFilter = (filterSelector,filterType) => {
		const filter = new Set();
		document.querySelectorAll(filterSelector).forEach(item => {
			if (item.dataset.checked == "1") {
				filter.add(item.dataset[filterType]);
			}
		});
		const filter_str = [...filter].join(';');
		return filter_str;
	};

	const dataTableInventory = $(`#table-inventory`)
		.on('preXhr.dt', function (e, settings, data) {
			data.get_data = inventoryMode;
			data.vendor_filter = createInventoryFilter('.filter-one.js-vendors', 'vendor');
			data.date_filter = createInventoryFilter('.filter-one.js-date', 'year');
		})
		.DataTable({
			ajax: {
				url: 'backend.php',
				data: function (d) {
					d.env = 'services';
					d.call = 'doGetInventory';
				}
			},
			dom: '<"mosaic-menu"B<"table-controls"plfr>ti>',
			columns: [							
				{ data: 'node', "name": "node_name", render: function (data, type, row, meta) {
					return `<span class="name-text">${data}</span>`;
				}, "width": "14%" },
				{ data: 'vendor', "name": "vendor", "width": "6%" },
				{ data: 'hw_model', "name": "hw_model", "width": "8%" },
				{ data: 'serial', "name": "serial", render: function (data, type, row, meta) {
					return `<span class="name-text editable" data-name="serial" data-value="${data}">${data}</span>`;
				}, "width": "12%"},
				{ data: 'software', "name": "software", render: function (data, type, row, meta) {
					return `<span class="name-text editable" data-name="software" data-value="${data}">${data}</span>`;
				}, "width": "6%" },
				{ data: 'hw_eos', "name": "hw_eos", render: function (data, type, row, meta) {
					return `<span class="name-text editable" data-name="hw_eos" data-value="${data}">${data}</span>`;
				}, "width": "6%" },
				{ data: 'hw_eol', "name": "hw_eol", render: function (data, type, row, meta) {
					return `<span class="name-text editable" data-name="hw_eol" data-value="${data}">${data}</span>`;
				}, "width": "6%" },
				{ data: 'sw_eos', "name": "sw_eos", render: function (data, type, row, meta) {
					return `<span class="name-text editable" data-name="sw_eos" data-value="${data}">${data}</span>`;
				}, "width": "6%" },
				{ data: 'sw_eol', "name": "sw_eol", render: function (data, type, row, meta) {
					return `<span class="name-text editable" data-name="sw_eol" data-value="${data}">${data}</span>`;
				}, "width": "6%" },
				{ data: 'ca_year', "name": "ca_year", render: function (data, type, row, meta) {
					return `<span class="name-text editable" data-name="ca_year" data-value="${data}">${data}</span>`;
				}, "width": "6%" },
				{ data: 'comments', "searchable": false, "orderable": false,
					render: function (data, type, row, meta) {
						let comments = '';
						data.forEach(item => {
							comments = item.comment;
						});
					return `<div class="comments-brief"><span class="name-text" data-name="comments" data-value="${comments}">${comments}</span><a href="#">&nbsp;</a></div>`;
				}, "width": "14%" },
				{ data: null , "searchable": false, "orderable": false,
					defaultContent: `
					<div class="action-buttons justify-content-center d-block d-xl-flex">
						<a href="#" data-locked='1'>
							<img class="icon-edit icon-edit-sm" data-edit src="img/edit.svg">
							<img class="icon icon-edit-sm hidden" data-undo src="img/undo.svg" title="Undo">
							<img class="icon icon-edit-sm hidden" data-done src="img/done.svg" title="Done">
							<img class="icon icon-edit-sm hidden" data-lock src="img/lock.svg" title="Switch to All">
							<img class="icon icon-edit-sm hidden" data-open src="img/lock_open.svg" title="Switch to one">
						</a>
						<a href="#"><img class="icon-delete icon-delete-sm" src="img/delete.svg"></a>
					</div>`,
				"width": "10%" },
			],
			buttons: 
			{
				dom: {
					container: {
						tag: 'div',
						className: 'mosaic-buttons'
					},
					button: {
						tag: 'button',
						className: []
					},
					buttonLiner: {
						tag: null
					}

				},
				buttons: [
					{
						extend: "excel",
						text: 'Export Data',
						title: null,
						className: 'mosaic-excel btn-devices btn-devices-export',
						filename: '* Export',
						attr: {
							title: 'Export to Excel',
							id: exportMosaic_selector
						},
						tag: 'a',
						exportOptions: {
							columns: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
						}
					},
					{
						tag: 'label',
						text: 'Import Data',
						className: 'btn-devices',
						attr: {
							for: 'loadInventory',
							id: 'btnLoadloadInventory',
						},
						action: function (e, dt, node, config) {
							const target = e.target;
							document.querySelector(`#${target.getAttribute('for')}`).click();
						}
					},
					{
						tag: 'div',
						className: 'inventory-filters',
						action: function (e, dt, node, config) {
							const target = e.target;
							e.preventDefault();
							if (target.tagName === 'BUTTON') {
								const list = document.querySelector('.inventory-filters-list');
								if (list.classList.contains('hidden')) {
									list.classList.remove('hidden');
								} else {
									list.classList.add('hidden');
								}
							} else if (target.closest('.filter-one')) {
								const parent_p = target.closest('.filter-one');
								if (parent_p.dataset.checked == "1") {
									parent_p.dataset.checked = "0";
									parent_p.querySelector('.js-filter-on').classList.add('hidden');
									parent_p.querySelector('.js-filter-off').classList.remove('hidden');
								} else {
									parent_p.dataset.checked = "1";
									parent_p.querySelector('.js-filter-on').classList.remove('hidden');
									parent_p.querySelector('.js-filter-off').classList.add('hidden');
								}
								this.draw();
							}
						},
						text: `<button class="btn-devices">Vendors</button>
							<div class="inventory-filters-list hidden">
								<p class="filter-one js-vendors" data-vendor="cisco" data-checked="1">
									<img class="icon icon-edit-sm js-filter-off hidden" src="img/check_box_outline.svg">
									<img class="icon icon-edit-sm js-filter-on " src="img/check_box.svg">
									Cisco
								</p>
								<p class="filter-one js-vendors" data-vendor="juniper" data-checked="1">
									<img class="icon icon-edit-sm js-filter-off hidden" src="img/check_box_outline.svg">
									<img class="icon icon-edit-sm js-filter-on " src="img/check_box.svg">
									Juniper
								</p>
								<p class="filter-one js-vendors" data-vendor="a10" data-checked="1">
									<img class="icon icon-edit-sm js-filter-off hidden" src="img/check_box_outline.svg">
									<img class="icon icon-edit-sm js-filter-on " src="img/check_box.svg">
									A10
								</p>
							</div>
						`
					},
					{
						tag: 'div',
						className: 'inventory-filters',
						action: function (e, dt, node, config) {
							const target = e.target;
							e.preventDefault();
							if (target.tagName === 'BUTTON') {
								const list = target.closest('.inventory-filters').querySelector('.inventory-filters-list');
								if (list.classList.contains('hidden')) {
									list.classList.remove('hidden');
								} else {
									list.classList.add('hidden');
								}
							} else if (target.closest('.filter-one')) {
								const parent_p = target.closest('.filter-one');
								if (parent_p.dataset.checked == "1") {
									parent_p.dataset.checked = "0";
									parent_p.querySelector('.js-filter-on').classList.add('hidden');
									parent_p.querySelector('.js-filter-off').classList.remove('hidden');
								} else {
									parent_p.dataset.checked = "1";
									parent_p.querySelector('.js-filter-on').classList.remove('hidden');
									parent_p.querySelector('.js-filter-off').classList.add('hidden');
								}
								this.draw();
							}
						},
						text: `<button class="btn-devices">Year</button>
							<div class="inventory-filters-list hidden">
								<p class="filter-one js-date" data-year="2022" data-checked="1">
									<img class="icon icon-edit-sm js-filter-off hidden" src="img/check_box_outline.svg">
									<img class="icon icon-edit-sm js-filter-on" src="img/check_box.svg">
									2022
								</p>
								<p class="filter-one js-date" data-year="2023" data-checked="1">
									<img class="icon icon-edit-sm js-filter-off hidden" src="img/check_box_outline.svg">
									<img class="icon icon-edit-sm js-filter-on" src="img/check_box.svg">
									2023
								</p>
								<p class="filter-one js-date" data-year="2024" data-checked="1">
									<img class="icon icon-edit-sm js-filter-off hidden" src="img/check_box_outline.svg">
									<img class="icon icon-edit-sm js-filter-on" src="img/check_box.svg">
									2024
								</p>
								<p class="filter-one js-date" data-year="2025" data-checked="1">
									<img class="icon icon-edit-sm js-filter-off hidden" src="img/check_box_outline.svg">
									<img class="icon icon-edit-sm js-filter-on" src="img/check_box.svg">
									2025
								</p>
								<p class="filter-one js-date" data-year="2026" data-checked="1">
									<img class="icon icon-edit-sm js-filter-off hidden" src="img/check_box_outline.svg">
									<img class="icon icon-edit-sm js-filter-on" src="img/check_box.svg">
									2026
								</p>
								<p class="filter-one js-date" data-year="2027" data-checked="1">
									<img class="icon icon-edit-sm js-filter-off hidden" src="img/check_box_outline.svg">
									<img class="icon icon-edit-sm js-filter-on" src="img/check_box.svg">
									2027
								</p>
								<p class="filter-one js-date" data-year="2028" data-checked="1">
									<img class="icon icon-edit-sm js-filter-off hidden" src="img/check_box_outline.svg">
									<img class="icon icon-edit-sm js-filter-on" src="img/check_box.svg">
									2028
								</p>
								<p class="filter-one js-date" data-year="2029" data-checked="1">
									<img class="icon icon-edit-sm js-filter-off hidden" src="img/check_box_outline.svg">
									<img class="icon icon-edit-sm js-filter-on" src="img/check_box.svg">
									2029
								</p>
								<p class="filter-one js-date" data-year="2030" data-checked="1">
									<img class="icon icon-edit-sm js-filter-off hidden" src="img/check_box_outline.svg">
									<img class="icon icon-edit-sm js-filter-on" src="img/check_box.svg">
									2030
								</p>
							</div>
						`
					}
				]
			},
			lengthMenu: [[100, 200, -1],[100, 200, "All"]],
			pageLength: 100,
			processing: true,
			serverSide: true,
			serverMethod: "POST",
			search: {
				return: true
			},
			autoWidth: false,
		});

	// const dataTableEFCR = $(`#table-efcr`)
	// .on('preXhr.dt', function (e, settings, data) {
	// 	data.get_data = efcrMode;
	// })
	// .DataTable({
	// 	dom: '<"mosaic-menu"B<"table-controls"plfr>ti>',
	// 	paging: false,
	// 	searching: false,
	// 	ordering: false,
	// 	info: false,
	// 	autoWidth: false,
	// 	columns: [
	// 		{ data: 'eFCRnumber', "name": "eFCR Number", render: function (data, type, row, meta) {
	// 			if (data === undefined) { data = '&nbsp;'}
	// 			return `<span class="name-text editable new-tag" contenteditable>${data}</span>`;
	// 		}, "width": "15%"},
	// 		{ data: 'policyName', "name": "Policy Name", render: function (data, type, row, meta) {
	// 			if (data === undefined) { data = '&nbsp;'}
	// 			return `<span class="name-text editable new-tag" contenteditable>${data}</span>`;
	// 		}, "width": "15%"},
	// 		{ data: 'sourceZone', "name": "Source Zone", render: function (data, type, row, meta) {
	// 			if (data === undefined) { data = '&nbsp;'}
	// 			return `<span class="name-text editable new-tag" contenteditable>${data}</span>`;
	// 		}, "width": "10%"},
	// 		{ data: 'sourceSubnet', "name": "Source subnet", render: function (data, type, row, meta) {
	// 			if (data === undefined) { data = '&nbsp;'}
	// 			return `<span class="name-text editable new-tag" contenteditable>${data}</span>`;
	// 		}, "width": "10%"},
	// 		{ data: 'destinationZone', "name": "Destination Zone", render: function (data, type, row, meta) {
	// 			if (data === undefined) { data = '&nbsp;'}
	// 			return `<span class="name-text editable new-tag" contenteditable>${data}</span>`;
	// 		}, "width": "10%"},
	// 		{ data: 'destinationSubnet', "name": "Destination Subnet", render: function (data, type, row, meta) {
	// 			if (data === undefined) { data = '&nbsp;'}
	// 			return `<span class="name-text editable new-tag" contenteditable>${data}</span>`;
	// 		}, "width": "10%"},
	// 		{ data: 'protocol', "name": "Protocol", render: function (data, type, row, meta) {
	// 			if (data === undefined) { data = '&nbsp;'}
	// 			return `<span class="name-text editable new-tag" contenteditable>${data}</span>`;
	// 		}, "width": "8%"},
	// 		{ data: 'port', "name": "Port", render: function (data, type, row, meta) {
	// 			if (data === undefined) { data = '&nbsp;'}
	// 			return `<span class="name-text editable new-tag" contenteditable>${data}</span>`;
	// 		},
	// 		"width": "4%"},
	// 		{ data: 'PHUBSites', "name": "PHUB sites", render: function (data, type, row, meta) {
	// 			if (data === undefined) { data = '&nbsp;'}
	// 			return `<span class="name-text editable new-tag" contenteditable>${data}</span>`;
	// 		}, "width": "10%"},
	// 		{ data: null , "searchable": false, "orderable": false,
	// 				defaultContent: `
	// 				<div class="action-buttons justify-content-center d-block d-xl-flex">
	// 					<a href="#" data-locked='1'>
	// 						<img class="icon-edit icon-edit-sm" data-add src="img/add_circle.svg">
	// 						<img class="icon-edit icon-edit-sm" data-add-copy src="img/add_task.svg">
	// 						<img class="icon icon-edit-sm hidden" data-undo src="img/undo.svg" title="Undo">
	// 						<img class="icon icon-edit-sm hidden" data-done src="img/done.svg" title="Done">
	// 					</a>
	// 					<a href="#"><img class="icon-delete icon-delete-sm" data-delete src="img/delete.svg"></a>
	// 				</div>`,
	// 				"width": "8%"
	// 		},
	// 	],
	// 	buttons: {
	// 		dom: {
	// 			container: {
	// 				tag: 'div',
	// 				className: 'mosaic-buttons'
	// 			},
	// 			button: {
	// 				tag: 'button',
	// 				className: []
	// 			},
	// 			buttonLiner: {
	// 				tag: null
	// 			}

	// 		},
	// 		buttons: [
	// 			{
	// 				tag: 'label',
	// 				text: 'Import Data',
	// 				className: 'btn-devices',
	// 				attr: {
	// 					for: 'loadEFCR',
	// 					id: 'btnEFCR',
	// 				},
	// 				action: function (e, dt, node, config) {
	// 					const target = e.target;
	// 					const input = target.getAttribute('for');
	// 					document.querySelector(`#${input}`).click();
	// 				}
	// 			},
	// 			{
	// 				tag: 'label',
	// 				text: 'Export Data',
	// 				className: 'btn-devices',
	// 				attr: {
	// 					id: 'btnEFCRExport',
	// 				},
	// 				action: function (e, dt, node, config) {
	// 					const json_table = [];
	// 					dt.rows().every( function() {
	// 						const row = this.data();
	// 						json_table.push(row);
	// 					});

	// 					formEFCRExport.reset();
	// 					formEFCRExport.querySelector('input[name="env"]').setAttribute('value', 'services');
	// 					formEFCRExport.querySelector('input[name="call"]').setAttribute('value', 'exportEFCR');
	// 					formEFCRExport.querySelector('input[name="efcrTable"]').setAttribute('value', JSON.stringify(json_table));
	// 					formEFCRExport.requestSubmit();				
	// 				}
	// 			}
	// 		],
	// 	},
	// });

	// dataTableEFCR.row.add({}).draw();


	const saveContent = () => {
		const savedName = (pageNameEdit.innerText.trim() !== ''  ? pageNameEdit.innerText.trim() : prompt('Enter the Page Name', savedPageName));

		if (savedName) {
			const body = {
				env: 'documentation',
				book_id: newPage.dataset.book_id,
				id: page_id,
				action: 'savePage',
				name: savedName,
				html: tinymce.activeEditor.getContent(),
			}
			sendRequest('POST', requestURL, body).then(showPageContent);
		}
	};

	const getBooksList = () => {
		window.open(
			`${wikiURL}/autologin.html?site=${b64EncodeUnicode(
				location.origin + location.pathname + requestURL
			)}&s=${b64EncodeUnicode(document.cookie)}&ldap=${wikiLDAPAuth}`,
			"_blank"
		);
	};

	const getBook = (id) => 
	{
		if (id != +id) return false;
		const body = {
			env: 'documentation',
			innerMethod: 'GET',
			action: `books/${id}`
		}
		sendRequest('POST', requestURL, body).then((data) => {
			if (data && data.success && data.success.answer) {
				setBookTitle(data.success.answer.name, data.success.answer.id, pagesTitle);
			}
		});
	};

	const getPageList = book_id => {
		if (book_id != +book_id) return false;
		const body = {
			env: 'documentation',
			innerMethod: 'GET',
			action: `pages?filter[book_id]=${book_id}`
		}
		newPage.dataset.book_id = book_id;
		sendRequest('POST', requestURL, body).then((data) => {
			showItemList(data, pagesList, ['id', 'book_id']);
		});
	};

	const getPageContent = page_id => {
		if (page_id != +page_id) return false;
		const body = {
			env: 'documentation',
			innerMethod: 'GET',
			action: `pages/${page_id}`
		}
		sendRequest('POST', requestURL, body).then(showPageContent);
	};

	const getAttachmentsList = page_id => {
		if (page_id != +page_id) return false;
		const body = {
			env: 'documentation',
			innerMethod: 'GET',
			action: `attachments?filter[uploaded_to]=${page_id}`
		}
		newAttachment.dataset.page_id = page_id;
		newAttachment.style.display = '';
		sendRequest('POST', requestURL, body).then((data) => {
			showItemList(data, bookAttachmentsList, ['id', 'uploaded_to']);
		});
	};

	const downloadAttachment = id => {
		if (id != +id) return false;
		const body = {
			env: 'documentation',
			innerMethod: 'GET',
			action: `attachments/${id}`
		}
		sendRequest('POST', requestURL, body).then((data) => {
			if (data && data.success && data.success.answer && data.success.answer.links) {
				try {
						const a = document.createElement('span');
						a.insertAdjacentHTML('beforeend', data.success.answer.links.html);
						window.open(a.querySelector('a').href);
				} catch (e) {
					tinymce.activeEditor.notificationManager.open({
						text: `An error occurred. Problem downloading file from link: ${data.success.answer.links.html}`,
						type: 'error'
					});
				}
			}
		});
	};

	const showSearchResult = (data) => {
		searchContainer.textContent = '';
		if (data && data.success && data.success.answer) {
			data.success.answer.data.forEach(item => {
				searchContainer.insertAdjacentHTML('beforeEnd', `
					<div class="search-result-item" data-id="${item.id}" data-type="${item.type}" data-book_id="${item.book_id ? item.book_id : '0'}">
						<h3><span class="item-name">${item.name}</span> - <span class="search-type">${item.type}</span></h3>
						<div class="preview-html">${item.preview_html.content}</div>
						<a href="${item.url}" target="_blank" class="book-url" title="Open in Bookstack">${item.preview_html.name}</a>
					</div>
				`);
			});
			if (data.success.answer.total != 0) {
				searchContainer.style.display = '';
			}
		}
	};

	const deleteItem = ({action, item, itemName, id, callback}) => {
		tinymce.activeEditor.windowManager.confirm(`Do you want delete ${itemName}?`, (state) => {
			if (state) {
				const body = {
					env: 'documentation',
					id: id,
					action: action,
					item: item,
				}
			sendRequest('POST', requestURL, body).then(callback);
			}
		});
	};

	const saveBook = (bookName, id = 0) => {
		const name = bookName.replace(/\n/g, " ").trim();
		
		if (name == '') return false;

		const body = {
			env: 'documentation',
			action: 'saveBook',
			id: id,
			name: name.replace(/\n/g, ""),
		}
		sendRequest('POST', requestURL, body).then(() => {
			getBooksList();
			if (id) {
				getBook(id);
			}
		});
	};

	newBook.addEventListener('click', (e) => {
		e.preventDefault();
		const nameNewBook = prompt('Enter the name for new book', '');
		if (nameNewBook) {
			saveBook(nameNewBook);
		}
	});

	newPage.addEventListener('click', (e) => {
		e.preventDefault();
		clearPageContent();
	});

	newAttachment.addEventListener('click', (e) => {
		e.preventDefault();
		if (newAttachment.dataset.page_id && newAttachment.dataset.page_id != '0') {
			bookFileAttachment.click();
		}
	});

	bookFileAttachment.addEventListener('change', (e) => {
		e.preventDefault();
		const target = e.target;
		bookFileName.value = target.files[0].name;
		uploaded_to_page.value = newAttachment.dataset.page_id;
		formAddAttachment.requestSubmit();
	});

	formSearch.addEventListener('submit', (e) => {
		e.preventDefault();
		const formData = new FormData(e.target);
		let paramStr = '';
		for (let [key, value] of formData.entries()) {
			if (value.trim() != '') {
				paramStr += `${key}=${value.trim()}&`;
			}
		}
		const body = {
			env: 'documentation',
			innerMethod: 'GET',
			action: `search?${paramStr}`
		};
		if (paramStr != '') {
			searchContainer.style.display = 'none';
			sendRequest('POST', requestURL, body).then(showSearchResult);
		}
	});

	formAddAttachment.addEventListener('submit', (e) => {
		e.preventDefault();
		const formData = new FormData(e.target);
		sendPostFile(requestURL, formData).then((data) => {
			if (data && data.success && data.success.answer) {
				getAttachmentsList(data.success.answer.uploaded_to);
			}
		});
	});

	const switchToPageView = (bookName = null, book_id = null) => {
		booksDiv.classList.add('d-none');
		pagesDiv.classList.remove('d-none');
		showBooksDiv.classList.remove('d-none');
		setBookTitle(bookName, book_id, pagesTitle);
	};

	searchContainer.addEventListener('click', (e) => {
		e.preventDefault();
		const target = e.target;
		const divSearch = target.closest('.search-result-item');
		if (target.closest('.book-url')) {
			window.open(target.closest('.book-url').href, '_blank');
			return true;
		}
		if (divSearch) {
			switch (divSearch.dataset.type) {
				case 'page':
					getPageContent(divSearch.dataset.id);
					getBook(divSearch.dataset.book_id);
					switchToPageView();
					break;
				case 'book':
					getPageList(divSearch.dataset.id);
					clearPageContent({
						bookName: divSearch.querySelector('.item-name').innerText,
						id: divSearch.dataset.id
					});
					break;
				default:
					break;
			}
			
		}
	});

	showBooks.addEventListener('click', (e) => {
		e.preventDefault();
		newPage.dataset.book_id = '0';
		booksDiv.classList.remove('d-none');
		pagesDiv.classList.add('d-none');
		showBooksDiv.classList.add('d-none');
		pagesTitle.innerText = '';
		clearPageContent();
	});

	booksList.addEventListener('click', (e) => {
		const target = e.target;
		const parent = target.closest('li');
		if (parent) {
			const itemName = parent.querySelector('.list-item-name').textContent;
			if (target.classList.contains('list-item-name')) {
				switchToPageView(itemName, parent.dataset.id);
				getPageList(parent.dataset.id);
			} else if (target.classList.contains('btn_delete')) {
				deleteItem({
					action: 'delete',
					item: 'books',
					itemName: itemName,
					id: parent.dataset.id,
					callback: getBooksList
				});
			}
		}
	});

	pagesList.addEventListener('click', (e) => {
		const target = e.target;
		const parent = target.closest('li');
		if (parent) {
			const itemName = parent.querySelector('.list-item-name').textContent;
			if (target.classList.contains('list-item-name')) {
				getPageContent(parent.dataset.id);
			}
			else if (target.classList.contains('btn_delete')) {
				deleteItem({
					action: 'delete',
					item: 'pages',
					itemName: itemName,
					id: parent.dataset.id,
					callback: () => {
						getPageList(newPage.dataset.book_id);
						clearPageContent();
					}
				});
			}
		}
	});

	bookAttachmentsList.addEventListener('click', (e) => {
		const target = e.target;
		const parent = target.closest('li');
		if (parent) {
			const itemName = parent.querySelector('.list-item-name').textContent;
			if (target.classList.contains('list-item-name')) {
				downloadAttachment(parent.dataset.id);
			}
			else if (target.classList.contains('btn_delete')) {
				deleteItem({
					action: 'delete',
					item: 'attachments',
					itemName: itemName,
					id: parent.dataset.id,
					callback: () => {
						getAttachmentsList(parent.dataset.uploaded_to);
					}
				});
			}
		}
	});

	pagesTitle.addEventListener('click', (e) => {
		e.preventDefault();
		const target = e.target;
		if (!target.getAttribute('contenteditable')) {
			target.setAttribute('contenteditable', true);
			target.innerText = b64DecodeUnicode(target.dataset.name);
			target.focus();
		}
	});

	pagesTitle.addEventListener('keyup', (e) => {
		const target = e.target;
		if (e.code === 'Escape') {
			target.blur();
		} else if (e.code === 'Enter') {
			saveBook(target.innerText, target.dataset.id);
		}
	});

	pagesTitle.addEventListener('blur', (e) => {
		const target = e.target;
		target.removeAttribute('contenteditable');
		target.innerText = b64DecodeUnicode(target.dataset.full_name);
	});

	const showItemList = (data, itemsList, attr = ['id']) => {
		itemsList.textContent = '';
		let datasetStr = '';
		if (data && data.success && data.success.answer && data.success.answer.data) {
			data.success.answer.data.forEach(item => {
				datasetStr = '';
				attr.forEach(elem => {
					if (item[elem]) {
						datasetStr += ` data-${elem}="${item[elem]}"`;
					}
				});
				itemsList.insertAdjacentHTML('beforeEnd', `
					<li ${datasetStr}>
						<div class="list-item">
							<span class="list-item-name">${item.name}</span>
							<button class="btn_delete">-</button>
						</div>
					</li>
				`);
			});
		} else {
			tinymce.activeEditor.notificationManager.open({
				text: 'An error occurred. You may not have permission to access the section',
				type: 'error'
			});
		}
	};

	const showPageContent = (data) => {
		if (data && data.success && data.success.answer) {
			try {
				const pageData = data.success.answer;
				tinymce.activeEditor.setContent(pageData.html);
				pageNameEdit.innerText = pageData.name;
				page_id = pageData.id;
				getPageList(pageData.book_id);
				getAttachmentsList(pageData.id);
			} catch (e) {
				tinymce.activeEditor.notificationManager.open({
					text: 'An error occurred. This page may have been removed',
					type: 'error'
				});
			}
		}
	};

	btnUpdateTaskExcel.disabled = true;
	btnUpdateTaskExcel.dataset['task_id'] = 0;
	
	async function sendRequest(method, url, body, showWait = false) {
		containerError.classList.add('d-none');
		const headers = {
			'Content-Type': 'application/json'
		};
		if(showWait) {
		// 	// setTimeout(() => {
				// $('#waitModal').modal('show');
		// 	// }, 500);
		}
		try {
			const response = await fetch(url, {
				method: method,
				body: JSON.stringify(body),
				headers: headers
			});
			const data = await response.json();
			return data;
		} catch (e) {
			console.error(e);
			$('#waitModal').modal('hide');
		}
	}

	async function sendRequestAutomator(method, url, body) {
		try {
			const response = await fetch(url, {
				method: method,
				body: body,
			});
			const data = await response.json();
			return data;
		} catch (e) {
			console.error(e);
			$('#waitModal').modal('hide');
		}
	}

	async function sendFile(method, url, body ) {
		try {
			const response = await fetch(url, {
				method: method,
				body: body,
			});
			const data = await response.json();
			return data;
		} catch (e) {
			console.error(e);
		}
	};

	async function sendPostFile(url, body) {
		try {
			const response = await fetch(url, {
				method: 'POST',
				body: body,
			});
			const data = await response.json();
			return data;
		} catch (e) {
			console.error(e);
		}
		return null;
	};
	/**
	 * Динамически создает и отправляет форму для скачивания файла
	 * @param {string} actionUrl - URL обработчика на сервере (например, 'render.php')
	 * @param {Object} params - Объект с данными формы { name: value }
	 * @param {string} method - Метод отправки ('POST' или 'GET')
	 */
	function downloadFileWithDynamicForm(actionUrl, params, method = 'POST') {
		const form = document.createElement('form');
		form.style.display = 'none';
		form.method = method;
		form.action = actionUrl;

		for (const key in params) {
			if (params.hasOwnProperty(key)) {
				const value = params[key];

				if (Array.isArray(value)) {
					value.forEach(subValue => {
						const input = document.createElement('input');
						input.type = 'hidden';
						input.name = `${key}[]`;
						input.value = JSON.stringify(subValue);
						form.appendChild(input);
					});
				} else {
					const input = document.createElement('input');
					input.type = 'hidden';
					input.name = key;
					input.value = value;
					form.appendChild(input);
				}
			}
		}
		document.body.appendChild(form);
		form.submit();
		form.remove();
	}

	const toggleSignIn = (mode) => {
		clearInputsForms();
		errorMsg.remove();
		$('#login-dialog').modal(mode);
	};

	const iniInterface = (useSignIn = false) => {
		currentUser = '';
		clearEditableFields();
		clearAllSection('data-showned');
		hideSuperUserElems();
		let body = {
			method: 'getRights',
		};
		if (useSignIn) {
			body = {
				method: 'signin',
			}
		}
		sendRequest('POST', requestURL, body).then(showInterface);
	};

	const logout = () => {
		const body = {
			method: 'logout',
		};
		location.hash = '';
		localStorage.removeItem('showMosaicEditItems');
		sendRequest('POST', requestURL, body).then(() => {
			location.reload();
		});
	};

	const toggleSection = (showSection, addParams = {}) => {
		if (showSection == '' || showSection == undefined) return;
		document.title = startDocumentTitle;
		location.hash = showSection;
		if (!!addParams.pageName) {
			location.hash = addParams.pageName;
		}
		let idx = 0;
		let additionalSectionProp = '';
		showSection = showSection.replace(/\s+/g, '');
		if (showSection !== 'documentation') {
			// section is document.querySelectorAll('.section');
			section.forEach((item, i) => {
				item.style.display = "none";
				if (showSection && item.classList.contains(showSection)) {
					idx = i;
				}
				if (item.id === 'section-mor') {
					additionalSectionProp = item.dataset.morGroup;
				}
			});
			if (showSection === 'template' || 
				showSection === 'templateDIP' ||
				showSection === 'ctemplate' ||
				showSection === 'mop' || 
				showSection === 'dip' || 
				showSection === 'cmop' ||
				showSection === 'templatecDIP' ||
				showSection === 'templatetDIP' ||
				showSection === 'tmop' ||
				showSection === 'ttemplate' ||
				showSection === 'cdip' || 
				showSection === 'tdip' || 
				showSection === 'cSDEPingtest' ||
				showSection === 'cSDEBundle'
				// showSection === 'projects-info'
				) {
				section[idx].append(renderMopDiv);
			} else if (showSection === 'ddp' || 
				showSection === 'templateDDP' || 
				showSection === 'templatetDDP'|| 
				showSection === 'templatecDDP'|| 
				showSection === 'templatesDDP'
			) {
				section[idx].append(renderDDPDiv);
			} 
			else if (showSection === 'mor') {
				section[idx].append(renderMorDiv);
			} 
			section[idx].style.display = "block";
		}

		clearOldData(showSection);

		cTemplate = 0;
		tTemplate = 0;
		ddpTemplate = 0;
		projectsMode = 0;
		formSave.classList.add('d-none');
		ddpFormSave.classList.add('d-none');
		switch (showSection) {
			case 'main':
				if (!section[idx].dataset['showned']) {
					// section[idx].dataset['showned'] = '1';
					getAllTask();
				}
				break;
			case 'status':
				if (!section[idx].dataset['showned']) {
					// section[idx].dataset['showned'] = '1';
					getTaskStatus();
				}
				break;
			case 'statistics':
				if (!section[idx].dataset['showned']) {
					// section[idx].dataset['showned'] = '1';
					getTaskStatistics();
				}
				break;
			case 'excel':
				if (!section[idx].dataset['showned']) {
					// section[idx].dataset['showned'] = '1';
					getTaskBoard();
				}
				break;
			case 'settings':
				if (!section[idx].dataset['showned']) {
					// section[idx].dataset['showned'] = '1';
					getKanboardUsers();
				}
				break;
			case 'automator':
				document.title = 'Automator';
				getAutomator();
				break;
			case 'services':
				document.title = 'Services';
				getMosaic();
				break;
			case 'documentation':
				// document.title = 'Documentation';
				// formSearch.reset();
				// formAddAttachment.reset();
				getBooksList();
				break;
			case 'template':
				document.title = 'Template';
				templateDip = 0;
				displayMOPElements(true);
				iniOGPA();
				break;
			case 'templateDIP':
				document.title = `${sde_ztm_name} Template`;
				location.hash = showSection;
				templateDip = 1;
				displayMOPElements(true);
				iniOGPA();
				break;
			case 'ctemplate':
				document.title = 'cTemplate';
				templateDip = 0;
				cTemplate = 1;
				displayMOPElements(true);
				iniOGPA();
				break;
			case 'ttemplate':
				document.title = 'tTemplate';
				templateDip = 0;
				tTemplate = 1;
				displayMOPElements(true);
				iniOGPA();
				break;
			case 'templatecDIP':
				document.title = `${ipcore_ztm_name} Template`;
				location.hash = showSection;
				templateDip = 1;
				cTemplate = 2;
				displayMOPElements(true);
				iniOGPA();
				break;
			case 'templatetDIP':
				document.title = `${transport_ztm_name} Template`;
				location.hash = showSection;
				templateDip = 1;
				tTemplate = 1;
				displayMOPElements(true);
				iniOGPA();
				break;
			case 'mop':
				document.title = 'MOP';
				docTitle.value = 'Method of Procedure (MOP)';
				templateDip = 0;
				gCounterMode = "mopCounter";
				displayMOPElements(false);
				iniOGPA();
				break;
			case 'cmop':
				document.title = 'cMOP';
				docTitle.value = 'Method of Procedure (MOP)';
				templateDip = 0;
				cTemplate = 1;
				gCounterMode = "mopCounter";
				displayMOPElements(false);
				iniOGPA();
				break;
			case 'tmop':
				document.title = 'tMOP';
				docTitle.value = 'Method of Procedure (MOP)';
				templateDip = 0;
				tTemplate = 1;
				// gCounterMode = "mopCounter";
				displayMOPElements(false);
				iniOGPA();
				break;
			case 'cdip':
				document.title = `${ipcore_ztm_name}`;
				docTitle.value = 'Zero Touch MOP (ZTM)';
				templateDip = 0;
				cTemplate = 2;
				gCounterMode = "mopCounter";
				displayMOPElements(false);
				iniOGPA();
				break;
			case 'tdip':
				document.title = `${transport_ztm_name}`;
				docTitle.value = 'Zero Touch MOP (ZTM)';
				templateDip = 0;
				tTemplate = 1;
				displayMOPElements(false);
				iniOGPA();
				break;
			case 'dip':
				document.title = `${sde_ztm_name}`;
				location.hash = showSection;
				// docTitle.value = 'Design Implementation Procedure (DIP)';
				docTitle.value = 'Zero Touch MOP (ZTM)';
				templateDip = 1;
				gCounterMode = "dipCounter";
				displayMOPElements(false);
				if (addParams['element']) {
					if (addParams['element'] === 'Capacity') {
						document.title = addParams['visibleName'];
					} else if (addParams['visibleName'] === 'eFCR') {
						document.title = addParams['visibleName'];
						iniOGPA(addParams);
					} else {
						document.title = addParams['visibleName'];
						iniOGPA(addParams);
					}
				} else {
					iniOGPA();
				}
				break;
			case 'cSDEPingtest':
			case 'cSDEBundle':
				if (showSection == 'cSDEPingtest') {
					bundleLink.classList.remove('hidden');
				} else {
					bundleLink.classList.add('hidden');
				}
				document.title = documentProperties[showSection].title;
				cSDEType.value = documentProperties[showSection].csde_type;
				cSDEType.closest('fieldset').querySelector('legend').textContent = documentProperties[showSection].title;
				if (addParams.reload != false) {
					displayMOPElements(false);
					iniOGPA(addParams);
				}
				break;
			case 'templatetDDP':
				document.title = 'Template DDP';
				location.hash = showSection;
				templateDDP = 1;
				ddpTemplate = 1;
				displayDDPElements(true);
				iniDDP(addParams);
				break;
			case 'templatecDDP':
				document.title = 'Template DDP';
				location.hash = showSection;
				templateDDP = 1;
				ddpTemplate = 1;
				displayDDPElements(true);
				iniDDP(addParams);
				break;
			case 'templatesDDP':
				document.title = 'Template DDP';
				location.hash = showSection;
				templateDDP = 1;
				ddpTemplate = 1;
				displayDDPElements(true);
				iniDDP(addParams);
				break;
			case 'ddp':
				document.title = 'DDP';
				templateDDP = 0;
				ddpTemplate = 1;
				displayDDPElements(false);
				iniDDP(addParams);
				break;
			case 'inventory':
				document.title = 'Inventory';
				iniInventory();
			case 'projects':
				document.title = 'Projects';
				projectsMode = 1;
				iniProjects();
				break;
			case 'mor':
				// document.title = addParams.pageName;
				iniMOR(addParams);
				break;
			default:
				break;
		}
		if (!!addParams.pageName) {
			document.title = addParams.pageName;
		}
	};

	const clearOldData = (...sections) => {
		for (let section of sections) {
			let dataContainer = document.querySelector(`section.${section} .dynamic-data`);
			if (dataContainer) {
				dataContainer.textContent = '';
			}
		}
	};

	menu.addEventListener('click', (e) => {
		const target = e.target;
		if (target.tagName === 'LI') {
			// if (target.dataset['section'] === 'documentation' && target.dataset.href.length > 10) {
			// 	window.open(target.dataset.href, '_blank');
			// }
			if (target.dataset.section === 'logout') {
				logout();
			} else if (target.dataset.section === 'login') {
				toggleSignIn('show');
			} else {
				// не удалять - не срабатывает переход по подменю
				// if (location.hash.substring(1) == target.dataset.section) return;

				selectMenuItem(target.parentNode, target.dataset.section, (!!target.dataset.subsection) ? target.dataset.subsection : false);
				toggleSection(target.dataset.section, 
				{'element': (target.dataset.element === undefined) ? false : target.dataset.element, 
				'activity': (target.dataset.activity === undefined) ? false : target.dataset.activity,
				'visibleName': (target.dataset.visibleName === undefined) ? false : target.dataset.visibleName,
				'groupName': (target.dataset.groupName === undefined) ? false : target.dataset.groupName,
				'pageName': (target.dataset.pageName === undefined) ? false : target.dataset.pageName});
			}
		} else if (!!target.closest('.menu-item')) {
			const parentItem = target.closest('.menu-item');
			const submenu = parentItem.querySelector('.submenu');
			const isOpen = parentItem.classList.contains('open');
			document.querySelectorAll('.menu-item').forEach(item => {
				if (item !== parentItem && item.classList.contains('open')) {
					item.classList.remove('open');
					const sub = item.querySelector('.submenu');
					if (sub) {
						sub.style.maxHeight = '0px';
					}
				}
			});
			if (isOpen) {
				parentItem.classList.remove('open');
				submenu.style.maxHeight = '0px';
			} else {
				parentItem.classList.add('open');
				submenu.style.maxHeight = submenu.scrollHeight + 'px';
			}
		}
	});

	bundleLink.addEventListener('click', (e) => {
		e.preventDefault();
		const target = e.target;
		const licSDEBundle = document.querySelector('[data-section="cSDEBundle"]');
		selectMenuItem(licSDEBundle.parentNode, licSDEBundle.dataset.section, (!!licSDEBundle.dataset.subsection) ? licSDEBundle.dataset.subsection : false);
		toggleSection(licSDEBundle.dataset.section, 
		{'element': (licSDEBundle.dataset.element === undefined) ? false : licSDEBundle.dataset.element, 
		'activity': (licSDEBundle.dataset.activity === undefined) ? false : licSDEBundle.dataset.activity,
		'visibleName': (licSDEBundle.dataset.visibleName === undefined) ? false : licSDEBundle.dataset.visibleName,
		'reload': false,
		});
		// target.classList.add('hidden');
	});

	const selectMenuItem = (menu, section, subsection = false) => {
		Array.from(menu.children).forEach(item => {
			item.style.backgroundColor = '';
		});
		try {
			let selector = `[data-section="${section}"]`;
			if (subsection) {
				selector = `[data-section="${section}"][data-subsection="${subsection}"]`;
			}
			menu.querySelector(selector).style.backgroundColor = 'rgba(0,0,0,0.1)';
		} catch (e) {
		};
	};

	const showInterface = (data) => {
		let loginAction = 'logout';
		const rights = {};
		let subMenuClass_ = '';
		if (data) {
			menu.textContent = '';
			let tStatus = 0, cStatus = 0, sStatus = 0;
			let subsStatus = 0;
			let tMenu = 0, cMenu = 0, sMenu = 0;
			if (!!data.success) {
				if (data.success.answer.user === 'defaultUser') {
					currentHash = '';
					loginAction = 'login'
				} else {
					currentUser = data.success.answer.user;
				}
				const collapsableTMenu = [],
					collapsableCMenu = [], 
					collapsableSMenu = [];
				data.success.answer.rights.forEach(({pageName, sectionAttr, sectionName, accessType}) => {
					if (pageName !== 'Documentation' && sectionName !== 'main')
					{
						if (pageName.toUpperCase() === 'TRANSPORT') {
							tStatus = 1;
						} else if (pageName.toUpperCase() === 'IP CORE') {
							cStatus = 1;
						} else if (pageName.toUpperCase() === 'SDE') {
							sStatus = 1;
						} else if (pageName.toUpperCase() === 'DDP') {
							pageName = pageName.toUpperCase();
						} else if (pageName.toUpperCase() === 'MOP') {
							pageName = 'MOP';
						} else if (pageName.toUpperCase() === 'TEMPLATE') {
							pageName = 'Template';
						} else if (pageName.toUpperCase() === 'CTEMPLATE') {
							pageName = 'cTemplate';
						} else if (pageName.toUpperCase() === 'CMOP' ) {
							pageName = 'cMOP';
						} else if (pageName.toUpperCase() === 'TTEMPLATE') {
							pageName = 'tTemplate';
						} else if (pageName.toUpperCase() === 'TMOP') {
							pageName = 'tMOP';
						}
						if (accessType != '') {	
							rights[sectionName] = accessType;
							let add_attrs = '';
							if (!!sectionChildren[sectionName] && Array.isArray(sectionChildren[sectionName])) {
								let temp_arr = sectionChildren[sectionName];
								add_attrs = `data-element="${temp_arr[0]}" data-activity="${temp_arr[1]}" data-csde_type="${temp_arr[2]}"`;
							}
							let simpleMenuItem = fillSimpleMenuItem(sectionAttr, accessType, add_attrs, pageName);
							
							if (tStatus == 1) {
								collapsableTMenu.push(fillSimpleMenuItem('templatetDIP', accessType, add_attrs, `${transport_ztm_name} Template`));
								collapsableTMenu.push(fillSimpleMenuItem('tdip', accessType, add_attrs, `${transport_ztm_name}`));
								collapsableTMenu.push(fillSimpleMenuItem('mor', accessType, 'data-group-name="transport" data-page-name="tMOR"', 'tMOR'));
								collapsableTMenu.push(fillSimpleMenuItem('templatetDDP', accessType, 'data-group-name="transport" data-page-name="tPre-DDP Template"', 'tPre-DDP Template'));
								collapsableTMenu.push(fillSimpleMenuItem('ddp', accessType, 'data-group-name="transport" data-page-name="tPre-DDP"', 'tPre-DDP'));
								tStatus = 0;
								tMenu = 1;
							} else if (cStatus == 1) {
								collapsableCMenu.push(fillSimpleMenuItem('templatecDIP', accessType, add_attrs, `${ipcore_ztm_name} Template`));
								collapsableCMenu.push(fillSimpleMenuItem('cdip', accessType, add_attrs, `${ipcore_ztm_name}`));
								collapsableCMenu.push(fillSimpleMenuItem('mor', accessType, 'data-group-name="ipcore" data-page-name="cMOR"', 'cMOR'));
								collapsableCMenu.push(fillSimpleMenuItem('templatecDDP', accessType, 'data-group-name="ipcore" data-page-name="cPre-DDP Template"', 'cPre-DDP Template'));
								collapsableCMenu.push(fillSimpleMenuItem('ddp', accessType, 'data-group-name="ipcore" data-page-name="cPre-DDP"', 'cPre-DDP'));
								cStatus = 0;
								cMenu = 1;
							} else if (sStatus == 1) {
								collapsableSMenu.push(fillSimpleMenuItem('templateDIP', accessType, add_attrs, `${sde_ztm_name} Template`));
								collapsableSMenu.push(fillSimpleMenuItem('dip', accessType, add_attrs, `${sde_ztm_name}`));
								collapsableSMenu.push(fillSimpleMenuItem('mor', accessType, 'data-group-name="sde" data-page-name="sMOR"', 'sMOR'));
								collapsableSMenu.push(fillSimpleMenuItem('templatesDDP', accessType, 'data-group-name="sde" data-page-name="sPre-DDP Template"', 'sPre-DDP Template'));
								collapsableSMenu.push(fillSimpleMenuItem('ddp', accessType, 'data-group-name="sde" data-page-name="sPre-DDP"', 'sPre-DDP'));
								sStatus = 0;
								subsStatus = 1;
								sMenu = 1;
							} else {
								menu.insertAdjacentHTML('beforeend', simpleMenuItem);
							}
							if (!!sectionChildren[sectionName] && typeof sectionChildren[sectionName] === 'object' && !Array.isArray(sectionChildren[sectionName]) && subsStatus == 1) {
								let ins_pos = 2;
								sectionAttr = 'dip';
								for (const [key, value] of Object.entries(sectionChildren[sectionName])) {
									collapsableSMenu.splice(ins_pos, 0, `<li data-section="${sectionAttr}" 
									data-visible-name="${key}" 
									data-access="${accessType}" data-element="${value[0]}" data-activity="${value[1]}"
									data-subsection="${value[2]}" class="${subMenuClass}">- ${key}</li>
									`);
									ins_pos++;
								}
							}
							if (sectionName === 'excel')
							{
								if (accessType === 'user')
								{
									toggleNoAccessRights('period-select', 'user-none', 'none');
								} else {
									toggleNoAccessRights('period-select', 'user-none', '');
								}
							} else if (sectionName === 'services') {
								if (accessType === 'admin')
								{
									showMosaicEditItems = '1';
								} else {
									showMosaicEditItems = '0';
								}
								localStorage.setItem('showMosaicEditItems', showMosaicEditItems);
							} else if (sectionName === 'mor') {
								if (accessType === 'user') {
									uploadsMor.classList.add('d-none');
								} else {
									uploadsMor.classList.remove('d-none');
								}
							}
						}
					}
				});
				wikiURL = data.success.answer.docsHref;
				wikiLDAPAuth = data.success.answer.doscLDAP;
				document.querySelector('#capacity-frame-link').textContent = data.success.answer.capacityHref;
				document.querySelector('#capacityFrame').src = data.success.answer.capacityHref;
				if (collapsableTMenu.length > 0) {
					menu.insertAdjacentHTML('beforeend', genCollapsableMenu('Transport', collapsableTMenu));
				}
				if (collapsableCMenu.length > 0) {
					menu.insertAdjacentHTML('beforeend', genCollapsableMenu('IP Core', collapsableCMenu));
				}
				if (collapsableSMenu.length > 0) {
					menu.insertAdjacentHTML('beforeend', genCollapsableMenu('SDE', collapsableSMenu));
				}
			}
			menu.insertAdjacentHTML('beforeend', `
				<li data-section="${loginAction}">${capitalize(loginAction)}</li>
			`);
			$('#waitModal').modal('hide');
			let section = '';
			if (!!rights[currentHash]) {
				section = currentHash;
			}
			/* else if (currentHash === 'documentation' && !!rights[currentHash]) {
				section = 'documentation';
			} */
			selectMenuItem(menu, section);
			// selectMenuItem(target.parentNode, target.dataset.section, (!!target.dataset.subsection) ? target.dataset.subsection : false);
			let paramSection = {};
			try {
				let sectionItem = document.querySelector(`li[data-section="${section}"]`);
				if (!!sectionItem.dataset.element && !!sectionItem.dataset.activity) {
					paramSection.element = sectionItem.dataset.element;
					paramSection.activity = sectionItem.dataset.activity;
				}
			} catch (e) {}
			// console.log(section);
			if ((tMenu == 1 && (currentHash == 'tPre-DDP' || currentHash == 'templatetDDP' ||currentHash == 'tMOR'|| currentHash == 'tdip' || currentHash == 'templatetDIP')) || 
				(cMenu == 1 && (currentHash == 'cPre-DDP' || currentHash == 'templatecDDP' || currentHash == 'cMOR' || currentHash == 'cdip' || currentHash == 'templatecDIP'))||
				(sMenu == 1 && (currentHash == 'sPre-DDP' || currentHash == 'templatesDDP'  || currentHash == 'sMOR' || currentHash == 'dip' || currentHash == 'templateDIP'))) {
				const tempParams = fillParamsForMenu(currentHash);
				section = tempParams.section;
				paramSection.groupName = tempParams.groupName;
				paramSection.pageName = tempParams.pageName;
				// console.log(tempParams);
			}
			toggleSection(section, paramSection);
		}
	};
	/**
	 * * @param {string} cHash - currentHash
	 * @returns {{section: string, groupName: string, pageName: string}} - object
	 */
	const fillParamsForMenu = (cHash) => {
		// console.log(subGroups[cHash].section);
		return {
			section: subGroups[cHash].section,
			groupName: subGroups[cHash].groupName,
			pageName: (subGroups[cHash].pageName !== undefined) ? subGroups[cHash].pageName: cHash,
		};
	};
	/**
	 * * @param {string} section_attr - section name
	 * * @param {string} access_type
	 * * @param {string} add_attrs - additional attributes
	 * * @param {string} page_name - additional attributes
	 * @returns {string} li element
	 */
	const fillSimpleMenuItem = (section_attr, access_type, add_attrs, page_name) => {
		return `
		<li data-section="${section_attr}" data-access="${access_type}" ${add_attrs}>${page_name}</li>
		`
	};
	const genCollapsableItems = (arrCollapsableItems) => {
		let str_items = '';
		arrCollapsableItems.forEach(item => {
			str_items += item;
		});
		return str_items;
	};
	const genCollapsableMenu = (menuName, arrCollapsableItems) => {
		return `
		<li class="menu-item">
			<div class="menu-header">
				<div class="menu-title-wrapper">
					<span>${menuName}</span>
				</div>
				<svg class="arrow-icon" viewBox="0 0 24 24">
					<path d="M7 10l5 5 5-5z"/>
				</svg>
			</div>
			<ul class="submenu">
				${genCollapsableItems(arrCollapsableItems)}
			</ul>
		</li>
		`;
	};

	const toggleNoAccessRights = (selector, elem, displayProp) => {
		try {
			const elemsToggle = document.querySelectorAll(`.${selector} .${elem}`);
			elemsToggle.forEach(item => {
				item.style.display = displayProp;
			});
		} catch (e) {}
	};

	const checkSignIn = (data) => {
		if(!!data.success && data.success.answer) {
			if (data.success.answer.rights) {
				toggleSignIn('hide');
				showInterface(data);
			} else {
				loginForm.append(errorMsg);
			}
		}
	};

	const toggleToUpdateMode = (btnUpdate, btnAdd, attachments = null) => {
		btnUpdate.classList.remove('d-none');
		btnAdd.classList.add('d-none');
		if (attachments) {
			attachments.classList.remove('invisible');
		}
	};

	const apiCallbackProps = {
		'getTagsByProject': function (data, container, addParameters) {
			fillSelect(data, container, addParameters);
		},
		'getColumns': function (data, container) {
			fillSelect(data, container);
		},
		'getAssignableUsers': function (data, container) {
			fillSelect(data, container);
		},
	};

	const fillFileInfo = (fileInfo, attachmentsList) => {
		let { file_id, file_name, file_size } = JSON.parse(fileInfo);
		attachmentsList.insertAdjacentHTML('beforeend', `
			<p class="file-delete-container">File name: <a href="${requestURL}?method=downloadTaskFile&id=${file_id}" class="file-download">${file_name}</a>, Size: ${file_size}
				<img class="file-delete" src="img/delete.svg" atl="Delete file" data-file_id="${file_id}" title="Delete file"/>
			</p>
		`);
	};

	const signIn = ({method = 'signIn', userName, password}) => {
		const body = {
			method: method,
			params: {
				'userName': userName,
				'password': password,
			}
		};
		if (method === 'signIn') {
			sendRequest('POST', requestURL, body).then(checkSignIn);	
		} else if (method === 'addUser' || method === 'modUser') {
			sendRequest('POST', requestURL, body).then(showAddedUser);	
		}
	};

	const modUser = (method, userName, password = '') => {
		const body = {
			method: method,
			params: {
				'userName': userName,
				'password': password,
			}
		};
		sendRequest('POST', requestURL, body).then(getKanboardUsers);
	};

	const modRights = (userName, newRights, token) => {
		const body = {
			method: 'setRights',
			params: {
				'userName': userName,
				'rights': newRights,
				'token': token,
			}
		};
		sendRequest('POST', requestURL, body).then(showModifiedRights);
	};

	const createTask = (callback) => {
		if (ticketTitle.value.trim().length == 0 || ticketCreator.value.trim().length == 0 || ticketDescription.innerText.trim().length == 0)
		{
			return false;
		}
		const body = {
			method: 'createTask',
			params: {
				title: ticketTitle.value,
				description: ticketDescription.innerText,
				creator: ticketCreator.value,
				OTL: ticketOTL.value,
				projectName: ticketProjectName.value,
				section: mainForm.value,
			},
		};
		sendRequest('POST', requestURL, body).then(callback);
	};

	const updateTask = (e) => {
		const body = {
			method: 'updateTask',
			params: {
				title: ticketTitle.value,
				description: ticketDescription.innerText,
				creator:ticketCreator.value,
				OTL: ticketOTL.value,
				projectName: ticketProjectName.value,
				id: btnUpdateTask.dataset['task_id'],
				section: mainForm.value,
			},
		};
		sendRequest('POST', requestURL, body).then(getAllTask);
	};

	const getAllTask = () => {
		formNewTask.reset();
		const body = {
			method: 'getAllTasks',
		}
		sendRequest('POST', requestURL, body, true).then(showAllTasks);
		ticketCreator.defaultValue = currentUser;
	};


	const getAllTaskFiles = (taskID, attachmentsList) => {
		const body = {
			method: 'getAllTaskFiles',
			params: {
				id: taskID,
			},
		}
		sendRequest('POST', requestURL, body).then((data) => {
			showAddedFileNew(data, attachmentsList);
		});	
	};

	const getBoard = (action = 0) => {
		clearOldData(action);
		const body = {
			method: 'getBoard',
			params: {
				status: 'all',
				section: action,
			},
		}
		if (action == 'status') {
		 	sendRequest('POST', requestURL, body, true).then(showStatusTable);
		} else if (action == 'statistics') {
			sendRequest('POST', requestURL, body, true).then(showStatisticsTable);
		} else {
			sendRequest('POST', requestURL, body, true).then(showBoardTable);
		}
	};

	const getKanboardUsers = () => {
		const body = {
			method: 'getKanboardUsers',
		}
		sendRequest('POST', requestURL, body).then(showUsers);
		body.method = 'getGroupsList';
		sendRequest('POST', requestURLProject, body).then(showGroupsProject);
	}

	const getDataFromKanboard = (apiName, apiProps, container, addParameters = null) => {
		const body = {
			method: apiName,
		};
		if (addParameters) {
			try {
				for (const [key, value] of Object.entries(addParameters)) {
					body[key] = value;
				}
			} catch (e) {}
		}
		sendRequest('POST', requestURL, body).then((data) => {
			apiProps[apiName](data, container, addParameters);
		});
	};

	const fillSelect = (data, elemList, addParameters = null) => {
		if (!!data.success) {
			if (addParameters) {
				return fillObjSelect(data.success.answer, elemList, true);
			}
			elemList.innerHTML = '<option value="" selected disabled hidden>Choose...</option>';
			data.success.answer.forEach(function (item) {
				elemList.insertAdjacentHTML('beforeend', `
					<option value="${item}">${item}</option>
				`);
			});
		}
		elemList.value = '';
	};

	const fillObjSelect = (data, elemList, keyAsAttr = false) => {
		elemList.innerHTML = '<option value="" selected disabled hidden>Choose...</option>';
		try {
			data.forEach((item) => {
				for (const [key, value] of Object.entries(item)) {
					if (keyAsAttr) {
						elemList.insertAdjacentHTML('beforeend', `
						<option value="${value}" data-project="${key}">${value}</option>
					`);
					} else {
						elemList.insertAdjacentHTML('beforeend', `
						<option value="${key}">${value}</option>
					`);
					}
				}
			});
		}
		catch (e) {}
		elemList.value = '';
	};

	const editExcelTask = (e) => {
		e.preventDefault();
		const target = e.target;
		if (target.classList.contains('icon-edit')) {
			const taskTicket = target.closest('.task-ticket-excel');
			if (!!taskTicket) {
				clearExcelTicketFields();
				toggleToUpdateMode(btnUpdateTaskExcel, btnAddTaskExcel);
				selectTR('.task-ticket-excel', taskTicket);
				const taskID = taskTicket.dataset['task_id'];
				if (taskID !== 0) {
					btnCreateTaskFileExcel.setAttribute('task_id', taskID);
					getAllTaskFiles(taskID, attachmentsContainerExcel);
				}
				for(const item of taskTicket.children)
				{
					const itemValue = item.dataset['item_value'];
					const inputID = item.dataset['item_id'];
					if(!itemValue || !inputID) continue;
					let inputElem = document.querySelector(`#${inputID}`);
					try {
						if (inputElem.tagName === 'DIV') {
							inputElem.innerText = itemValue;
						} else {
							inputElem.value = itemValue;
						}
					} catch (e) {}
				}
				// 
				const taskDescription = ticketDescriptionExcel.innerText;
				const positionCreator = taskDescription.lastIndexOf(textCreatorHeader);
				const positionOTL = taskDescription.lastIndexOf(textOTLHeader);
				let extDescriptionPosition = 0;
				let endPositionOTL, endPositionCreator = 0;

				if (positionOTL !== -1) {
					extDescriptionPosition = positionOTL;
				} else {
					// ticketOTLExcel.value = '';
				}
				if (positionCreator !== -1) {
					if (!extDescriptionPosition || (extDescriptionPosition > positionCreator)) {
						extDescriptionPosition = positionCreator;
					}
				} else {
					ticketCreatorExcel.value = '';
				}
				if (extDescriptionPosition) {
					ticketDescriptionExcel.innerText = taskDescription.substring(0, extDescriptionPosition).trim();
					if (positionOTL < positionCreator) {
						endPositionOTL = positionCreator;
						endPositionCreator = taskDescription.length;
					} else {
						endPositionCreator = positionOTL;
						endPositionOTL = taskDescription.length;
					}
					if (positionOTL !== -1) {
						// ticketOTLExcel.value = taskDescription.substring(positionOTL + textOTLHeader.length, endPositionOTL).trim();
					}
					if (positionCreator !== -1) {
						ticketCreatorExcel.value = taskDescription.substring(positionCreator + textCreatorHeader.length, endPositionCreator).trim();	
					}
				} else {
					ticketDescriptionExcel.innerText = taskDescription.trim();
				}

				taskExcel_id.value = taskID;
				btnUpdateTaskExcel.dataset['task_id'] = taskID;
				btnUpdateTaskExcel.disabled = false;

				inputStatus.dispatchEvent(selectCnange);
			}
		} else if (target.classList.contains('icon-delete')) {
			const taskTicket = target.closest('.task-ticket-excel');
			if (!!taskTicket) {
				const taskID = taskTicket.dataset['task_id'];
				btnRemove.dataset['task_id'] = taskID;
				ticketTitleExcel.textContent = taskTicket.querySelector('.ticket-title-table').dataset['item_value'];
				$('#modalRemoveDialog').modal('show');
			}
		}
	};

	const editStatusTask = (e) => {
		e.preventDefault();
		const target = e.target;
		if (target.classList.contains('icon-edit')) {
			if (previousElem === target) {
				return false;
			}
			formNewTaskStatus.reset();
			previousElem = target;
			ticketCreatorStatus.value = currentUser;

			const taskID = setFieldsEditForm(target, '.task-ticket-status', taskStatus_id);

			inputGroupRequest.dispatchEvent(selectCnange);
			toggleToUpdateMode(btnUpdateTaskStatus, btnAddTaskStatus, attachmentsAreaStatus);
			// creatorApply.classList.remove('d-none');
			if (taskID !== 0) {
				btnCreateTaskFileStatus.setAttribute('task_id', taskID);
				getAllTaskFiles(taskID, attachmentsContainerStatus);
			}
			// 
			const taskDescription = ticketDescriptionStatus.innerText;
			const positionCreator = taskDescription.lastIndexOf(textCreatorHeader);
			const positionOTL = taskDescription.lastIndexOf(textOTLHeader);
			let extDescriptionPosition = 0;
			let endPositionOTL, endPositionCreator = 0;

			if (positionOTL !== -1) {
				extDescriptionPosition = positionOTL;
			} else {
				// ticketOTLStatus.value = '';
			}
			if (positionCreator !== -1) {
				if (!extDescriptionPosition || (extDescriptionPosition > positionCreator)) {
					extDescriptionPosition = positionCreator;
				}
			} else {
				// ticketCreatorStatus.value = '';
			}
			if (extDescriptionPosition) {
				ticketDescriptionStatus.innerText = taskDescription.substring(0, extDescriptionPosition).trim();
				if (positionOTL < positionCreator) {
					endPositionOTL = positionCreator;
					endPositionCreator = taskDescription.length;
				} else {
					endPositionCreator = positionOTL;
					endPositionOTL = taskDescription.length;
				}
				if (positionOTL !== -1) {
					// ticketOTLStatus.value = taskDescription.substring(positionOTL + textOTLHeader.length, endPositionOTL).trim();
				}
				if (positionCreator !== -1) {
					// ticketCreatorStatus.value = taskDescription.substring(positionCreator + textCreatorHeader.length, endPositionCreator).trim();	
				}
			} else {
				ticketDescriptionStatus.innerText = taskDescription.trim();
			}
			formNewTaskStatus.addEventListener('input', toggleFormStatusToNew);
		}
	};

	const toggleFormStatusToNew = () => {
		let element = document.activeElement;
		if (element.tagName !== 'BODY' && element.type !== 'file') {
			btnUpdateTaskStatus.disabled = false;
			btnCreateTaskFileStatus.removeAttribute('task_id');
			attachmentsContainerStatus.textContent = '';
		}
	};

	const setFieldsEditForm = (targetElem, rowSelector, elemTaskID) => {
		let taskID = 0, originTaskID = 0;
		const rowTask = targetElem.closest(rowSelector);
		if (!!rowTask) {
			selectTR(rowSelector, rowTask);
			taskID = rowTask.getAttribute('data-task_id');
			originTaskID = rowTask.getAttribute('data-origin_id');
			for(const item of rowTask.children)
			{
				const itemValue = item.dataset['item_value'];
				const inputID = item.dataset['item_id'];
				if(!itemValue || !inputID) continue;
				const inputElem = document.querySelector(`#${inputID}`);
				if (!!inputElem) {
					if (inputElem.nodeName === 'DIV') {
						inputElem.innerText = itemValue;
					} else {
						inputElem.value = itemValue;
					}

					if (inputElem.getAttribute('data-disable_on_update') == '1') {
						inputElem.readOnly = true;
						inputElem.classList.add('text-muted');
					}
				}
			}
			elemTaskID.value = taskID;
			if (originTaskID && originTaskID != 0) {
				elemTaskID.value = originTaskID;
			}
			// delete prevValues['creatorStatus'];
			// document.querySelector('#prevValues').value = b64EncodeUnicode(JSON.stringify(prevValues));
			ticketCreatorStatus.dataset['old_value'] = ticketCreatorStatus.value;
		}
		return taskID;
	};

	const showAddedFileNew = (data, attachmentsList) => {
		if (data && data.success && data.success.answer.files) {
			const taskID = data.success.answer.id;
			fillFileTaskInfo(data.success.answer.files, taskID);
			attachmentsList.textContent = '';
			(data.success.answer.files).forEach(fileItem => fillFileInfo(JSON.stringify(fileItem), attachmentsList));
		}
	};

	const showAddedUser = (data) => {
		if (data.success.answer && (data.success.answer.length > 0 || Object.keys(data.success.answer).length > 0)) {
			getKanboardUsers();
		}
	};

	const removeFileFromList = (resultFileList) => {
		if (!!resultFileList.success.answer) {
			if (fileDeleted != 0) {
				fileDeleted.remove();
				fileDeleted = 0;
				const taskID = resultFileList.success.answer.id;
				fillFileTaskInfo(resultFileList.success.answer.files, taskID);
			}
		}
	};
	const filesAttached = (filesArray) => {
		if (filesArray.length) {
			const filesAttachedView = `
				<img class="files-list" src="img/attach_file-small.svg" alt="file attached" data-files_list="${escapeHTML(JSON.stringify(filesArray.map(file => JSON.stringify(file))))}"/>
				`;
			return filesAttachedView;
		} else {
			return '';
		}
	};

	const fillFileTaskInfo = (filesArray, taskID) => {
		try {
			const fileTaskInfo = document.querySelector('#task_id_' + taskID);
			fileTaskInfo.innerHTML = filesAttached(filesArray);
		}
		catch (e) {}
	};

	const actionTask = (event) => {
		const target = event.target;
		const hrefAction = target.closest('.task-ticket');
		if (!!hrefAction)
		{
			const taskTitle = hrefAction.querySelector('.task-title');
			const taskDescription = hrefAction.querySelector('.task-description');
			const taskProjectName = hrefAction.querySelector('.task-project-name');
			const taskID = hrefAction.dataset['task_id'];
			const positionCreator = taskDescription.innerText.lastIndexOf(textCreatorHeader);
			const positionOTL = taskDescription.innerText.lastIndexOf(textOTLHeader);
			const filesList = hrefAction.querySelector('.files-list');
			let extDescriptionPosition = 0;
			let endPositionOTL, endPositionCreator = 0;
			fileAttach = hrefAction.querySelector('.file-attach');
			if (positionOTL !== -1) {
				extDescriptionPosition = positionOTL;
			} else {
				ticketOTL.value = '';
			}
			if (positionCreator !== -1) {
				if (!extDescriptionPosition || (extDescriptionPosition > positionCreator)) {
					extDescriptionPosition = positionCreator;
				}
			} else {
				ticketCreator.value = '';
			}
			if (extDescriptionPosition) {
				ticketDescription.innerText = taskDescription.innerText.substring(0, extDescriptionPosition).trim();
				if (positionOTL < positionCreator) {
					endPositionOTL = positionCreator;
					endPositionCreator = taskDescription.innerText.length;
				} else {
					endPositionCreator = positionOTL;
					endPositionOTL = taskDescription.innerText.length;
				}
				if (positionOTL !== -1) {
					ticketOTL.value = taskDescription.innerText.substring(positionOTL + textOTLHeader.length, endPositionOTL).trim();
				}
				if (positionCreator !== -1) {
					ticketCreator.value = taskDescription.innerText.substring(positionCreator + textCreatorHeader.length, endPositionCreator).trim();	
				}
			} else {
				ticketDescription.innerText = taskDescription.innerText.trim();
			}
			attachmentsContainer.textContent = '';
			if (!!filesList) {
				JSON.parse(filesList.dataset['files_list']).forEach((item) => {
					fillFileInfo(item, attachmentsContainer);
				});
			}
			ticketTitle.value = taskTitle.textContent;
			ticketProjectName.value = taskProjectName.textContent;
			btnUpdateTask.dataset['task_id'] = taskID;
			btnCreateTaskFile.setAttribute('task_id', taskID);
			taskMain_id.value  = taskID;
			toggleToUpdateMode(btnUpdateTask, btnAddTask, attachmentsArea);
		}
	};

	const clearEditableFields = () => {
		formNewTask.reset();
	};

	const clearAllSection = (shownedSections) => {
		document.querySelectorAll(`[${shownedSections}]`).forEach(item => {
			item.removeAttribute(shownedSections);
		});
		clearOldData('main','status', 'statistics', 'excel');
	};

	const clearExcelTicketFields = () => {
		ticketExcelForm.reset();
	};

	const selectTR = (selector, taskTicket = null) => {
		const taskTickets = document.querySelectorAll(selector);
		taskTickets.forEach(item => {
			item.classList.remove('table-primary');
		});
		if (taskTicket) {
			taskTicket.classList.add('table-primary');
		}
	};

	const refreshBoardTable = (hideTaskNoDate = false) => {
		// const taskTickets = document.querySelectorAll('.task-ticket-excel');
		let {dayStart, dayEnd} = tsPeriodDays(periodDays);

		dataTableExcel.clear().rows.add(excelDataArray).draw();
		excelDataArray.forEach(item => {
			let date_started = parseInt(item.dataset['date_started'], 10);
			if (hideTask({date_started, dayStart, dayEnd, hideTaskNoDate}) === 'dt-row-none') {
				item.classList.add('dt-row-none');
			} else {
				item.classList.remove('dt-row-none');
			}
		});
		dataTableExcel.rows('.dt-row-none').remove().draw();
	};

	const createTaskFileNew = (e, btnFile, attachmentsList, callback = null) => {
		const target = e.target;
		const inputData = new FormData(target.form);
		let task_id = 0;
		const formData = new FormData();
		const fileStatusTaskID = btnFile.getAttribute('task_id');
		if (!!fileStatusTaskID) {
			task_id = fileStatusTaskID;
		}
		if (target.files[0]) {
			if (task_id != 0) {
				formData.append('file', target.files[0]);
				formData.append('method', 'createTaskFile');
				formData.append('id', task_id);
				sendFile('POST', requestURL, formData).then((data) => {
					showAddedFileNew(data, attachmentsList);
					if (callback) {
						callback();
					}
				});
			} else {
				attachmentsList.insertAdjacentHTML('afterbegin', `File name: ${target.files[0].name}, Size: ${target.files[0].size} (waiting for upload)<br>`);
			}
		}
	};

	const attachmentsAction = (e) => {
		const target = e.target;
		let fileAction = target.closest('.file-delete');
		if (!!fileAction) {
			fileDeleted = target.closest('.file-delete-container');
			const body = {
				method: 'removeTaskFile',
				params: {
					id: fileAction.dataset['file_id'],
				},
			}
			sendRequest('POST', requestURL, body).then((data) => {
				removeFileFromList(data);
			});
		}
	};

	const showModifiedRights = (data) => {
		getKanboardUsers();
	};

	const clearInputsForms = () => {
		formsAuth.forEach(form => {
			form.reset();
		});
	};

	const actionForUsers = (e) => {
		e.preventDefault();
		rightsForm.reset();
		const target = e.target.closest('tr');
		const href = e.target.closest('a');
		target.querySelectorAll('a').forEach(item => {
			if (item == href) {
				const userName = target.dataset['username'];
				if (!!userName) {
					const action = href.dataset['action'];
					if (action === 'delUser') {
						modUser('delUser', userName);
					} else if (action === 'setRights') {
						target.childNodes.forEach(td => {
							if (td.nodeName === 'TD' && td.dataset['select']) {
								setSelectMode(td.dataset['mode'], td.dataset['select']); 
							}
						});
						newUsernameInput.value = userName;
						rightsUserName.value = userName;
						btnAddUser.textContent = 'Change password';
						newUserForm.dataset['method'] = 'modUser';
						newUsernameInput.readOnly = true;
						newPasswordInput.value = '';
						setRightsContainer.style.display = 'block';
					}
				}
				
			}
		});
		
	};

	const setSelectMode = (selectName, selectMode) => {
		const select = document.querySelector(`select[data-selectname="${selectName}"]`);
		if (!!select) {
			select.value = selectMode;
		}
	};

	const removeTask = () => {
		$('#modalRemoveDialog').modal('hide');
		const body = {
			method: 'removeTask',
			params: {
				id: btnRemove.dataset['task_id'],
				section: ticketExcelForm.querySelector('#excelForm').value,
			},
		}
		sendRequest('POST', requestURL, body).then(removeTaskFull);
	};

	const removeTaskFull = (data) => {
		if (!!data.success) {
			const id = data.success.answer.id;
			if (!!id) {
				const tr_excel = tableExcel.querySelector(`tr[data-task_id="${id}"]`);
				if (tr_excel) {
					tr_excel.remove();
				}
			}
		}
	};

	const getTaskBoard = () => {
		clearExcelTicketFields();
		getDataFromKanboard('getColumns', apiCallbackProps, inputStatus);
		getDataFromKanboard('getAssignableUsers', apiCallbackProps, inputName);
		getDataFromKanboard('getTagsByProject', apiCallbackProps, ticketProjectNameExcel);
		getBoard('excel');
		ticketCreatorExcel.defaultValue = currentUser;
	};

	const getTaskStatus = () => {
		formNewTaskStatus.reset();
		getDataFromKanboard('getTagsByProject', apiCallbackProps, ticketProjectNameStatus, {'splitProjects': '1'});
		getBoard('status');
		ticketCreatorStatus.defaultValue = currentUser;
	};

	const getTaskStatistics = () => {
		getBoard('statistics');
	};

	function attachFileStatus(data) {
		if (data.success && data.success.answer && data.success.answer.id && btnCreateTaskFileStatus.files[0]) {
			taskStatus_id.value = data.success.answer.id;
			btnCreateTaskFileStatus.setAttribute('task_id', data.success.answer.id);
			btnCreateTaskFileStatus.dispatchEvent(new Event('change'));
		} else {
			getTaskStatus();
		}
	}

	function attachFileExcel(data) {
		if (data.success && data.success.answer && data.success.answer.id && btnCreateTaskFileExcel.files[0]) {
			taskExcel_id.value = data.success.answer.id;
			btnCreateTaskFileExcel.setAttribute('task_id', data.success.answer.id);
			btnCreateTaskFileExcel.dispatchEvent(new Event('change'));
		} else {
			getTaskBoard();
		}
	}

	

	const getAutomator = () => {
		commonAutomatorRequest({
			formParams: {
				doShowAllDevives: 1,
			},
			URL: automatorURL,
			callback: showAutomator
		});
	};

	const getMosaic = () => {
		initMosaicElems();
		mosaicTable.ajax.reload();
	};

	const updateDevicesData = (args) => {
		const body = {
			env: 'services',
			call: 'updateDevicesData',
		};
		sendRequest('POST', requestURL, Object.assign(body, args)).then((data) => {
			if (data && data.success && data.success.answer) {
				showMosaic();
			} else {
				location.hash = '';
			}
		});
	};

	const updateInventoryData = (args) => {
		const body = {
			env: 'services',
			call: 'updateInventoryData',
		};
		sendRequest('POST', requestURL, Object.assign(body, args)).then((data) => {
			if (data && data.success && data.success.answer) {
				iniInventory();
			} else {
				location.hash = '';
			}
		});
	};

	const doGetTemplates = () => {
		commonAutomatorRequest({
			formParams: {
				doGetTemplates: 1,
			},
			URL: automatorURL,
			callback: showTemplates
		});
	};

	function showAddedTask(data)
	{
		attachmentsContainer.textContent = '';
		toggleToUpdateMode(btnUpdateTask, btnAddTask, attachmentsArea);
		if(data.success && data.success.answer) {
			let {id, date_creation, description, title, project_name, files = []} = data.success.answer;
			btnUpdateTask.dataset['task_id'] = data.success.answer.id;
			btnCreateTaskFile.setAttribute('task_id', id);
			ticketsContainer.insertAdjacentHTML('afterbegin', `
					<div class="task-ticket" data-task_id="${id}">
						<a href="#" class="task-action" data-task_id="${id}">#${id}</a>
						<p class="task-title">${title}</p>
						<p class="task-description">${description}</p>
						<p class="task-project">Project: <span class="task-project-name">${project_name}</span></p>
						<div class="task-footer">
							<span id="task_id_${id}" class="file-attach">${filesAttached(files)}</span>
							<span>${timestampToDate(date_creation)}</span>
						</div>
					</div>
				`);
		}
	}

	function showAllTasks(data)
	{
		if (data && data.success) {
			getDataFromKanboard('getTagsByProject', apiCallbackProps, ticketProjectName);
			ticketsContainer.textContent = '';
			data.success.answer.sort(byField('date_creation'));
			data.success.answer.forEach(function ({
				id, creator_id, date_completed, date_creation, description, title, project_name, files
			}) 
			{
				ticketsContainer.insertAdjacentHTML('beforeend', `
					<div class="task-ticket" data-task_id="${id}">
						<a href="#" class="task-action" data-task_id="${id}">#${id}</a>
						<p class="task-title">${title}</p>
						<p class="task-description">${description}</p>
						<p class="task-project">Project: <span class="task-project-name">${project_name}</span></p>
						<div class="task-footer">
							<span id="task_id_${id}" class="file-attach">${filesAttached(files)}</span>
							<span>${timestampToDate(date_creation)}</span>
						</div>
					</div>
				`);
			});
		}
		else if (!!data.error) {
			containerError.innerText = data.error.error;
			containerError.classList.remove('d-none');
		}
		$('#waitModal').modal('hide');
	}

	const showBoardTable = (data) => {
		clearExcelTicketFields();
		excelDataArray.length = 0;
	
		let {dayStart, dayEnd} = tsPeriodDays(periodDays);
		const projects = data.success.answer.pop();
		data.success.answer.forEach(function ({
			id, date_started, title, reference, description, project_name, fields, assignee_name, status, editable
		}) {
			let disable_edit = (editable === 0) ? "invisible" : "";
			
			const date_master = (!!fields['master_date']) ? parseInt(fields['master_date'], 10) : date_started;
			const time_started = timestampToTime(date_master);
			const warningDateClass = (date_master !== date_started) ? 'bg-warning' : '';
			
			const tr = document.createElement('tr');
			tr.classList.add('task-ticket-excel', hideTask({date_started, dayStart, dayEnd}));
			tr.dataset.task_id = id;
			tr.dataset.date_started = date_master;
			tr.innerHTML = `
				<td class="ticket-id" data-item_value="${project_name}" data-item_id="inputProjectExcel">${id}</td>
				<td class="ticket-date ${warningDateClass}" data-item_value="${timestampToDate(date_master, false)}" data-item_id="inputDate">${timestampToDate(date_master, false)} ${time_started}</td>
				<td class="ticket-name" data-item_value="${assignee_name}" data-item_id="inputName">${assignee_name}</td>
				<td class="ticket-title-table" data-item_value="${title}" data-item_id="inputTitle">${title}</td>
				<td class="ticket-reference" data-item_value="${reference}" data-item_id="inputReference">${reference}</td>
				<td class="ticket-capop" data-item_value="${fields['capop']}" data-item_id="inputCapOp">${fields['capop']}</td>
				<td class="ticket-otl" data-item_value="${fields['otl']}" data-item_id="inputOtl">${fields['otl']}</td>
				<td class="ticket-status" data-item_value="${status}" data-item_id="inputStatus">${status}</td>
				<td class="text-center" data-item_value="${time_started.substring(0, 2)}" data-item_id="inputTime">
					<a href="#" class="${disable_edit}"><img class="icon-edit icon-edit-sm" src="img/edit.svg"></a>
				</td>
				<td class="text-center" data-item_value="${description}" data-item_id="ticketDescriptionExcel">
					<a href="#" class="${disable_edit}"><img class="icon-delete icon-delete-sm" src="img/delete.svg"></a>
				</td>	
			`;
			excelDataArray.push(tr);
		});
		refreshBoardTable();
	};

	const showStatisticsTable = (data) => {
		dataTableStatistics.clear().draw();
		if (!!data.success) {
			const projects = data.success.answer.pop();
			data.success.answer.forEach(function ({project_name, title, url, date_creation, fields}) {
				const tr = document.createElement('tr');
				tr.innerHTML = `
					<td>${project_name}</td>
	 				<td>${timestampToDate(date_creation, false)}</td>
	 				<td>${fields.otl}</td>
	 				<td>${title}</td>
	 				<td>${fields.creator}</td>
	 				<td>
	 					<a href="${url}" class="text-decoration-none" target="_blank">Link</a>
	 				</td>
	 			`;
				dataTableStatistics.row.add(tr);
			});
			dataTableStatistics.draw();
		} else if (!!data.error) {
			containerError.innerText = data.error.error;
			containerError.classList.remove('d-none');
		}
	};

	const showStatusTable = (data) => {
		if (!!data.success) {
			const projects = data.success.answer.pop();
			fillObjSelect([projects], inputGroupRequest);
			inputGroupRequest.dispatchEvent(selectCnange);
			// data.success.answer.sort(byField('date_creation'));
			data.success.answer.sort(byField('kanboard_project_id', true));
			data.success.answer.forEach(function ({ id, title, assignee_name, status, date_creation, date_started, reference, description, project_name, fields, kanboard_project_name, kanboard_project_id }) {
				const submitted_name = getField(fields, 'creator', '');
				const originTaskID = getField(fields, 'origintask', id);
				tableStatus.insertAdjacentHTML('beforeend', `
				 	<tr class="task-ticket-status" data-task_id="${id}" data-origin_id="${originTaskID}">
						<td>${id}</td>
						<td data-item_value="${title}" data-item_id="titleStatus">${title}</td>
						<td data-item_value="${submitted_name}" data-item_id="creatorStatus">${submitted_name}</td>
						<td data-item_value="${getOTL(fields)}" data-item_id="OTLStatus">${assignee_name}</td>
						<td data-item_value="${kanboard_project_id}" data-item_id="inputGroupRequest">${kanboard_project_name}</td>
						<td>${timestampToDate(date_creation, false)}</td>
						<td>${timestampToDate(date_started, false)}</td>
						<td data-item_value="${description}" data-item_id="ticketDescriptionStatus">${reference}</td>
						<td data-item_value="${project_name}" data-item_id="inputProjectStatus">${status}</td>
						<td class="text-center">
							<a href="#"><img class="icon-edit icon-edit-sm" src="img/edit.svg"></a>
						</td>
					</tr>
				`);
			});
			
		} else if (!!data.error) {
			containerError.innerText = data.error.error;
			containerError.classList.remove('d-none');
		}
		$('#waitModal').modal('hide');
	};

	const showUpdatedCreator = (data) => {
		if (!!data.success) {
			try {
				const selector = `.task-ticket-status[data-task_id="${data.success.answer.id}"]`;
				const tr = document.querySelector(selector);
				const creatorStatus = tr.querySelector('[data-item_id="creatorStatus"]');
				creatorStatus.innerText = data.success.answer.creator;
				creatorStatus.dataset['item_value'] = data.success.answer.creator;
			} catch (e) {
				ticketCreatorStatus.value = ticketCreatorStatus.dataset['old_value'];
			}
		}
	};

	const showAutomator = (data) => {
		if(!!data.answer) {
			while (listDevices.hasChildNodes()) {   
				listDevices.removeChild(listDevices.firstChild);
			}
			const tableNode = document.createElement('table');
			const tbodyNode = document.createElement('tbody');
			const trNodeIDs = document.createElement('tr');
			const tdNodeBlank2 = document.createElement('td');
			tdNodeBlank2.innerHTML = '<input type="checkbox" id="main_checkbox" title="check/uncheck all">';
			trNodeIDs.appendChild(tdNodeBlank2);
			for (var cell_idx in data.answer[0]) // get names
			{
				const tdNodeIDs = document.createElement('td');
				tdNodeIDs.innerText = data.answer[0][cell_idx];
				trNodeIDs.appendChild(tdNodeIDs);
			}
			tbodyNode.appendChild(trNodeIDs);
			
			for (let row_idx in data.answer)
			{
				if (row_idx == 0) continue;
				for (let device_idx in data.answer[row_idx])
				{
					const trNodeValues = document.createElement('tr');
					const tdNodeCB = document.createElement('td');
					tdNodeCB.innerHTML = `<input type="checkbox" id="cb_${device_idx}" class="check_box" name="checked_devices">`;
					trNodeValues.appendChild(tdNodeCB);
					for (let cell_idx in data.answer[row_idx][device_idx])
					{
						const tdNodeValues = document.createElement('td');
						tdNodeValues.innerText = data.answer[row_idx][device_idx][cell_idx];
						trNodeValues.appendChild(tdNodeValues);
					}
					tbodyNode.appendChild(trNodeValues);	
				}
			}
			tableNode.appendChild(tbodyNode);
			tableNode.classList.add('table', 'table-bordered', 'table-hover', 'table-sm');
			listDevices.appendChild(tableNode);
			document.getElementById('main_checkbox').addEventListener('click', checkAllCB);
		}
	};

	const showTemplates = (data) => {
		if (!!data.answer) {
			const templArr = data.answer;
			listTemplates.textContent = '';
			listTemplates.insertAdjacentHTML('beforeend', `
				<ul class="list-group template-list">
					${templArr.reduce((res, current) => res + `
						<li class="list-group-item py-0 d-flex justify-content-between">
							<span class="">${current[1]}</span>
							<span class="">
								<a href="${encodeURI(current[2] + current[1])}" download class="template-link">
									<img class="icon-delete" src="img/download.svg">
								</a>
								<a href="#" class="template-link template-action" data-id="${current[0]}" data-action="delete" data-filename="${encodeURI(current[1])}">
									<img class="icon-delete" src="img/delete.svg">
								</a>
							</span
							
						</li>
					`,
					 '')}
				</ul>
			`);
		} else {
			errorMsgAutomator.innerText = JSON.stringify(data);
			errorMsgAutomator.style.display = 'block';
		}
	};

	const showMosaic = () => {
		mosaicTable.ajax.reload();
	};

	const showComments = (deviceID, data) => {
		if (data && data.success) {
			commentsText.textContent = '';
			data.success.answer.forEach(item => {
				commentsText.insertAdjacentHTML('beforeend',
					`<p class="comment-text" id="comment_${item.id}"><span class="comment-date">${item.date}</span>${cr2br(item.comment)}</p>`
				);
			});
			btnCommentsModal.dataset.device_id = deviceID;
			$('#inventoryComments').modal({
				keyboard: true
		  });
		} else {
		}
	};

	const showModalDialog = ({attributes, dialogTitle, dialogQuestion, previousModal = null}, dialogModalProps = {selector:'#dialogModal', titleSelector:'#titleDialogModal', questionSelector: '#questionDialogModal'}) => {
		attributes.forEach(item => {
			for (const [attrName, attrValue] of Object.entries(item)) {
				modalCommand.setAttribute(attrName, attrValue);
			}
		});
		document.querySelector(dialogModalProps.titleSelector).innerText = dialogTitle;
		document.querySelector(dialogModalProps.questionSelector).innerText = dialogQuestion;
		if (previousModal) {
			$(previousModal).modal('hide');
		}
		$(dialogModalProps.selector).modal({
  			keyboard: true
		});
	};

	const clearProjectActivity = () => {
		projectsFullList.querySelectorAll('.project-band').forEach(project => {
			project.classList.remove('d-none');
		});
		formNewProject.classList.remove('d-none');
		activeProjects.querySelector('legend').textContent = 'Projects info';
		toggleProjectsActivityArea('hide');
		projectBriefData.classList.add('d-none');
		jsBackProjects.classList.add('d-none');
		activityInProjects = '0';
	};

	btnDevicesSelect.addEventListener('click', () => {
		if (typeof xls_files == 'undefined' || !xls_files) return false;
		uploadAutomatorItems({
			formParams: {
				doUploadDevices: 1,
				devicesFile: xls_files[0]
			},
			URL: automatorURL,
			callback: function () {
				$('#modalDevicesUploadDialog').modal('hide');
				getAutomator();
			}
		})
		xls_files = null;
	});

	document.querySelector('#templateFileUploadButton').addEventListener('change', (e) => 
	{
		const target = e.target;
		if (typeof target.files == 'undefined') return false;
			uploadAutomatorItems({
				formParams: {
					doUploadTemplate: 1,
					templateFile: target.files[0]
				},
				URL: automatorURL,
				callback: doGetTemplates,
			});
			target.value = '';
	});

	document.querySelector('#devicesFileUploadButton').addEventListener('change', function(e)
	{
		const target = e.target;
		xls_files = target.files;
	});


	document.querySelector('#deleteDevices').addEventListener('click', function()
	{
		modalCommand.setAttribute('modal-command', 'deleteDevices');
		document.getElementById('titleDialogModal').innerText = "Delete Device";
		document.getElementById('questionDialogModal').innerText = 'Do you want to delete selected devices?';
		$('#dialogModal').modal({
  			keyboard: true
		});
	});

	//project
	addUserGroup.addEventListener('click', function()
	{
		const selectedUser = document.querySelector('input[name="select-users-all"]:checked');
		const body = {
			method: 'addUserToGroup',
			user_name: selectedUser.dataset.user_name,
			group_id: groupsList.options[groupsList.selectedIndex].dataset.group_id
		}
		sendRequest('POST', requestURLProject, body).then(showGroupsProject);
	});

	removeUserFromGroup.addEventListener('click', function()
	{
		const selectedUser = document.querySelector('input[name="select-users-group"]:checked');
		const body = {
			method: 'removeUserFromGroup',
			user_name: selectedUser.dataset.user_name,
			group_id: groupsList.options[groupsList.selectedIndex].dataset.group_id
		}
		sendRequest('POST', requestURLProject, body).then(showGroupsProject);
	});

	btnGroupAppend.addEventListener('click', (e) => {
		const idx = groupsListProjects.options[groupsListProjects.selectedIndex].dataset.group_id;
		const groupInprojectGroups = projectGroups.querySelector(`INPUT[data-group_name="${groupsListProjects.options[groupsListProjects.selectedIndex].value}"`);
		if (groupInprojectGroups) {
			return;
		}
		const body = {};
		body.method = 'addGroupToProject';
		body.id = inputProjectID.value;
		body.group_ids = [idx];
		sendRequest('POST', requestURLProject, body).then((data) => {
			if (data.success && data.success.answer) {
				showProjectActivity(data);
				iniProjectsInfo();
			}
		});
	});

	btnGroupRemove.addEventListener('click', (e) => {
		const selectedGroup = document.querySelector('input[name="select-groups-project"]:checked');
		if (selectedGroup) {
			if (inputProjectID.value !== '0') {
				const body = {
					method: 'changeProjectActivity',
					id: inputProjectID.value,
					group_id: selectedGroup.dataset.group_id,
					group_fields: {
						group_idx: 0
					}
				}
				sendRequest('POST', requestURLProject, body).then((data) => {
					if (data.success && data.success.answer) {
						document.querySelector(`label[for="${selectedGroup.id}"]`).remove();
						selectedGroup.remove();
						showProjectActivity(data);
						iniProjectsInfo();
					}
				});
			}
		}
	});

	projectsFullList.addEventListener('click', async (e) => {
		e.preventDefault();
		const target = e.target;
		const projectActivity = target.closest('.project-activity');
		const projectSelected = target.closest('.project-header');
		const projectInfo = target.closest('.project-info');
		//clear projectActivity
		projectActivitiesList.length = 0;
		if (projectActivity && projectActivity.dataset.activity_id !== '0' && activityInProjects !== projectActivity.dataset.activity_id) {
			if (projectActivity.dataset.activity_id == '-1') {
				return;
			}
			//get projectActivity
			activityInProjects = projectActivity.dataset.activity_id;
			const currentProject = projectActivity.closest('.project-band');
			e.currentTarget.querySelectorAll('.project-band').forEach(project => {
				if (project !== currentProject) {
					project.classList.add('d-none');
				}
			});
			activityProjectID = projectActivity.dataset.project_id;
			activityGroupID = projectActivity.dataset.group_id;
			const body = {
				method: 'getProjectsActivityByID',
				id: projectActivity.dataset.activity_id,
			}
			projectBriefData.querySelector('#project-brief-number').value = currentProject.dataset.projectNumber;
			projectBriefData.querySelector('#project-brief-name').value = currentProject.dataset.projectName;
			projectBriefData.querySelector('#project-brief-description').value = currentProject.dataset.projectDescription;
			projectBriefData.classList.remove('d-none');
			ddpTemplate = 0;
			if (projectActivity.dataset.morStatus == '1') {
				sendRequest('POST', requestURLProject, body).then(async (data) => {
					formMor.reset();
					await iniMORTables();
					showProjectMORForm(data, parseInt(projectActivity.dataset.ogpaGroup));
				});
			} else if (projectActivity.dataset.ddpStatus == '1') {
				sendRequest('POST', requestURLProject, body).then((data) => {
					ddpTemplate = 1;
					showProjectDDPForm(data, parseInt(projectActivity.dataset.ogpaGroup));
				});
			} else {
				sendRequest('POST', requestURLProject, body).then((data) => {
					showProjectActivityForm(data, parseInt(projectActivity.dataset.ogpaGroup));
				});
			}
			jsBackProjects.classList.remove('d-none');
		} else if (projectActivity && projectActivity.dataset.activity_id == '0') {
			const currentProject = projectActivity.closest('.project-band');
			projectBriefData.querySelector('#project-brief-number').value = currentProject.dataset.projectNumber;
			projectBriefData.querySelector('#project-brief-name').value = currentProject.dataset.projectName;
			projectBriefData.querySelector('#project-brief-description').value = currentProject.dataset.projectDescription;

			// toggleProjectsActivityArea('show', renderMopDiv);
			// resetHardCodeDesign();
			// displayMOPElements(false);
			projectFileNumber = 0;
			projectDocsList.length = 0;
			const downloadProject = target.closest('[data-download-project]');
									
			if (downloadProject) {
				let finishedActivities = 0;
				let totalActivities = 0;
				currentProject.querySelectorAll('.project-activity').forEach(activityElem => {
					if (activityElem.dataset.activity_id != '0' && activityElem.dataset.activity_id != '-1') {
						totalActivities++;
						if (activityElem.dataset.activity_finished == '2') {
							finishedActivities++;
							projectActivitiesList.push(activityElem.dataset.activity_id);
						}
					}
				});
				if (totalActivities > 0 && finishedActivities == totalActivities) {
					const itemsInProject = [];
					for (const activity of projectActivitiesList) 
					{
						const currentActivityItem = currentProject.querySelector(`.project-activity[data-activity_id='${activity}']`);
						if (currentActivityItem) {
							let activityType = '';
							if (currentActivityItem.dataset.morStatus == '1') {
								activityType = 'MOR';
								// addMORToProject.disabled = false;
							} else if (currentActivityItem.dataset.ddpStatus == '1') {
								activityType = 'DDP';
							} else {
								activityType = 'DIP';
							}
							itemsInProject.push({
								'activityId': activity,
								'activityType': activityType,
							});
						}
					}
					getProjectDocs(itemsInProject);
				}
				
				return;
				//код if ниже - не используем, меняется логика формирования документов
				if (finishedActivities == totalActivities) {
					for (const activity of projectActivitiesList) 
					{
						const currentActivityItem = currentProject.querySelector(`.project-activity[data-activity_id='${activity}']`);
						if (currentActivityItem) {
							cTemplate = parseInt(currentActivityItem.dataset.ogpaGroup);
							const data = await sendRequest('POST', requestURLProject, {
								method: 'getProjectsActivityByID',
								id: activity,
							});
							if (data && data.success && data.success.answer) {
								let fieldProps = [];
								try {
									fieldProps = JSON.parse(data.success.answer.detail.field_json_props);
								} catch (e) {
								}
								const dataObject = {
									success: {
										answer: fieldProps
									}
								};
								cTemplate = getOGPANum();
								projectGroupName = data.success.answer.detafillSelectFieldil.group_name;
								showActivityFields(dataObject);
								fillCTemplateFields(formAdmin);
								fillSelectField(selPrimeElement, data.success.answer.detail.element, true);
								fillSelectField(selActivity, data.success.answer.detail.activity, true);
								formSubmit.dataset.projectDownload = '1';
								formFields.querySelector('#projectActivityCount').value = projectActivitiesList.length;
								formSubmit.innerText = 'Download';
								await submitRenderForm(formFields, activity, 1);
							}
						}
					}
					if (projectFileNumber == projectActivitiesList.length) {
						const proj_ = JSON.parse(document.querySelector('#projectGroupsAct').textContent);
						const gr_list = JSON.stringify(proj_[projectActivity.dataset.project_id]);
						formFields.querySelector('#groupList').value = gr_list;
						// submitRenderForm(formFields, activity, 2);
					}
				}
			}
			toggleProjectsActivityArea('hide');
		} else if (projectSelected && jsBackProjects.classList.contains('d-none')) {
			const body = {
				method: 'getProjectsActivity',
				id: projectSelected.dataset.project_id,
			}
			sendRequest('POST', requestURLProject, body).then(showProjectActivity);
			inputProjectID.value = projectSelected.dataset.project_id;
			projectSubmit.textContent = 'Save';
		} else if (projectInfo) {
			projectInfo.classList.toggle('expanded');
		}
	});

	jsBackProjects.addEventListener('click', (e) => {
		e.preventDefault();
		clearProjectActivity();
	});

	// projectAdd
	formNewProject.addEventListener('submit', (e) => {
		e.preventDefault();
		const body = {};
		if (inputProjectID.value === '0') {
			body.method = 'addProject';
			body.value = projectName.value.trim();
			body.number = projectNumber.value.trim();
			body.text_field = projectText.value.trim();
			sendRequest('POST', requestURLProject, body).then(iniProjects);
		} else {
			body.method = 'changeProject';
			body.id = inputProjectID.value;
			body.value = projectName.value.trim();
			body.number = projectNumber.value.trim();
			body.text_field = projectText.value.trim();
			sendRequest('POST', requestURLProject, body).then((data) => {
				const selectedGroup = document.querySelectorAll('input[name="select-groups-project"]');
				const group_id_arr = [];
				for (const groupElem of selectedGroup) {
					group_id_arr.push(groupElem.dataset.group_id)
				}
				body.method = 'addGroupToProject';
				body.id = inputProjectID.value;
				body.group_ids = group_id_arr;
				sendRequest('POST', requestURLProject, body).then(iniProjects);
			});
		}
	});

	// projectReset
	formNewProject.addEventListener('reset', (e) => {
		projectText.value = '';
		inputProjectID.value = '0';
		projectSubmit.textContent = 'Create';
		projectGroups.textContent = '';
		btnProjectRemove.classList.add('d-none');
	});

	btnProjectRemove.addEventListener('click', (e) => {
		const project = document.querySelector('input[name="select-projects"]:checked');
		titleDialogModal.innerText = 'Remove project';
		questionDialogModal.innerText = `Do you really want to remove project number: ${projectNumber.value}?`;
		btnDialogModal.setAttribute('modal-command', 'removeProject');
		btnDialogModal.dataset['id'] = inputProjectID.value;
		$('#dialogModal').modal({
			keyboard: true
		});
	});

	function removeProject(projectID) {
		if (projectID !== '0') {
			const body = {
				method: 'removeProject',
				id: projectID,
			}
			sendRequest('POST', requestURLProject, body).then((data) => {
				if (data && data.success && data.success.answer) {
					formNewProject.reset();
					iniProjectsInfo();
				}
			});
		}
	}

	projectGroups.addEventListener('click', (e) => {
		const target = e.target;
		if (target.closest('.js-group-up') || target.closest('.js-group-down')) {
			const parentDiv = target.closest('.js-group-project');
			if (parentDiv) {
				const selectedGroup = parentDiv.querySelector('input[name="select-groups-project"]');
				const group_idx = parseInt(selectedGroup.dataset.group_idx);
				let new_idx = 0;
				const index = groupsIdxInProjects.indexOf(group_idx);
				if (target.closest('.js-group-up') && index > 0) {
					new_idx = groupsIdxInProjects[index - 1];
				} else if (target.closest('.js-group-down') && index < (groupsIdxInProjects.length - 1)) {
					new_idx = groupsIdxInProjects[index + 1];
				}
				if (new_idx != 0) {
					const body = {
						method: 'changeProjectActivity',
						id: inputProjectID.value,
						group_id: selectedGroup.dataset.group_id,
						group_fields: {
							group_idx: new_idx
						}
					}
					sendRequest('POST', requestURLProject, body).then(showProjectActivity);					
				}
			}
		}
	});

	projectGroups.addEventListener('dragstart', (e) => {
		const target = e.target;
		const group = target.querySelector('input[name="select-groups-project"]');
		if (group) {
			e
				.dataTransfer
				.setData('text/plain', group.id);
		}
	});

	projectGroups.addEventListener('dragover', (e) => {
		e.preventDefault();
	});

	projectGroups.addEventListener('drop', (e) => {
		const id = e.dataTransfer.getData('text/plain');
		const target = e.target;
		const group_elem = document.querySelector(`#${target.getAttribute('for')}`);
		if (group_elem && group_elem.id !== id) {
			const group_id = document.querySelector(`#${id}`).dataset.group_id;
			if (group_elem.dataset.group_idx != '0') {
				const body = {
					method: 'changeProjectActivity',
					id: inputProjectID.value,
					group_id: group_id,
					group_fields: {
						group_idx: group_elem.dataset.group_idx
					}
				}
				sendRequest('POST', requestURLProject, body).then((data) => {
					showProjectActivity(data);
					iniProjectsInfo();
				});
			}
		}
	});

	projectGroups.addEventListener('dragenter', (e) => {
		const target = e.target;
		const draggable_parent = target.closest('.js-group-project');
		if (target.nodeName === 'LABEL') {
			const dragged_id = e.dataTransfer.getData('text/plain');
			if (dragged_id != draggable_parent.id) {
				e.currentTarget.querySelectorAll('.js-group-project').forEach(element => {
					element.querySelector('label').style.backgroundColor = '';
				});
				target.style.backgroundColor = 'yellow';
			}
		}
	});

	document.querySelector('#downloadTemplate').addEventListener('click', function()
	{
		const arr_id_checked = getArraySelectedCbox(listDevices.querySelectorAll('.check_box'), 'cb_');
		$('#dialogModal').modal('hide');

		if (arr_id_checked.length)
		{
			commonAutomatorRequest({
			formParams: {
				doDownloadTemplate: 1,
				devices_id: JSON.stringify(arr_id_checked),
			},
			URL: automatorURL,
			callback: function (data) {
				document.location.href = data.answer;
			}
		});
		}
	});

	modalCommand.addEventListener('click', (e) => {
		const target = e.target;
		const modalCommandValue = target.getAttribute('modal-command');
		$('#dialogModal').modal('hide');
		switch(modalCommandValue)
		{
			case 'deleteTemplate':
				commonAutomatorRequest({
					formParams: {
						doDeleteTemplates: 1,
						templates_id: JSON.stringify([target.getAttribute('data-id')]),
					},
					URL: automatorURL,
					callback: doGetTemplates,
				});
				break;
			case 'deleteDevices':
				commonAutomatorRequest({
					formParams: {
						doDeleteDevices: 1,
						devices_id: JSON.stringify(getArraySelectedCbox(listDevices.querySelectorAll('.check_box'), 'cb_')),
					},
					URL: automatorURL,
					callback: getAutomator,
				});
				break;
			default:
		}
	});

	tableInventory.addEventListener('click', function (e) {
		e.preventDefault();
		const target = e.target;
		const expandInventory = target.closest('.js-expandInventory');
		const deleteTag = target.closest('.delete-tag');
		const saveTags = target.closest('.js-saveTags');
		const newChassis = target.closest('.js-newChassis');
		const undoNewChassis = target.closest('.js-undoNewChassis');
		
		if (expandInventory) {
			const parent_tr = expandInventory.closest('tr');
			const parent_a = expandInventory.closest('a');
			const chassisID = parent_tr.dataset.id;
			if (expandInventory.dataset.collapse != null) {
				const inventoryChilds = expandInventory.closest('table').querySelector('#inventoryChilds');
				try {
					inventoryChilds.remove();
				} catch (e) {
				}
				// tableParts.classList.add('hidden');
				tableTags.classList.add('hidden');
				// expandInventory.dataset['expanded'] = '0';
				expandInventory.closest('a').querySelector('[data-expand]').classList.remove('hidden');
				expandInventory.classList.add('hidden');
			} else if (expandInventory.dataset.expand != null){
				const rowIndex = parent_tr.rowIndex;
				const newRow = expandInventory.closest('table').insertRow(rowIndex + 1);
				newRow.id = 'inventoryChilds';
				newRow.dataset.id = chassisID;
				const newCell = newRow.insertCell();
				newCell.colSpan = parent_tr.cells.length;
				newCell.append(tableParts, tableTags);
				// tableParts.classList.remove('hidden');
				tableTags.classList.remove('hidden');
				expandInventory.closest('a').querySelector('[data-collapse]').classList.remove('hidden');
				expandInventory.classList.add('hidden');
				getChassisTags(chassisID);
			} if (expandInventory.dataset.edit != null) {
				const selfCell = expandInventory.closest('td');
				expandInventory.closest('tr').querySelectorAll('td').forEach((item) => {
					if (item !== selfCell) {
						item.setAttribute('contenteditable', true);
					}
				});
				expandInventory.closest('a').querySelector('[data-undo]').classList.remove('hidden');
				expandInventory.closest('a').querySelector('[data-done]').classList.remove('hidden');
				expandInventory.classList.add('hidden');
			} if (expandInventory.dataset.undo != null) {
				if (+chassisID) {
					expandInventory.closest('tr').querySelectorAll('td').forEach((item) => {
						const selfCell = expandInventory.closest('td');
						if (item !== selfCell) {
							item.removeAttribute('contenteditable');
							item.textContent = item.dataset.value;
						}
					});
					expandInventory.closest('a').querySelector('[data-edit]').classList.remove('hidden');
					expandInventory.closest('a').querySelector('[data-done]').classList.add('hidden');
					expandInventory.classList.add('hidden');
				} else {
					tInventory.querySelector('[data-id="0"]').remove();
					this.querySelector('.js-newChassis').classList.remove('hidden');
					this.querySelector('.js-undoNewChassis').classList.add('hidden');
				}
			} if (expandInventory.dataset.done != null) {
				const selfCell = expandInventory.closest('td');
				const newData = {};
				expandInventory.closest('tr').querySelectorAll('td').forEach((item) => {
					if (item !== selfCell) {
						newData[item.dataset.field] = item.textContent.trim();
						item.removeAttribute('contenteditable');
					}
				});
				setChassisData(chassisID, newData);
				expandInventory.closest('a').querySelector('[data-edit]').classList.remove('hidden');
				expandInventory.closest('a').querySelector('[data-undo]').classList.add('hidden');
				expandInventory.classList.add('hidden');
				this.querySelector('.js-newChassis').classList.remove('hidden');
				this.querySelector('.js-undoNewChassis').classList.add('hidden');
			}
		} else if (deleteTag) {
			inventoryTagsSet.delete(deleteTag.closest('.inventory-tag').dataset.tag);
			fillInventoryTags(inventoryTagsSet);
		} else if (saveTags) {
			setChassisTags(saveTags.closest('#inventoryChilds').dataset.id);
		} else if (newChassis) {
			tInventory.insertAdjacentHTML('afterbegin', `
				<tr data-id="0">
					<td data-field="chassis_name" data-value="" contenteditable>&nbsp;</td>
					<td data-field="vendor" data-value="" contenteditable>&nbsp;</td>
					<td data-field="model" data-value="" contenteditable>&nbsp;</td>
					<td data-field="software" data-value="" contenteditable>&nbsp;</td>
					<td data-field="serial" data-value="" contenteditable>&nbsp;</td>
					<td data-field="year_service" data-value="" contenteditable>&nbsp;</td>
					<td data-field="comment" data-value="" contenteditable>&nbsp;</td>
					<td>
						<a href="#">
							<img class="icon-edit icon-edit-sm js-expandInventory hidden" data-edit src="img/edit.svg" title="Edit">
							<img class="icon-edit icon-edit-sm js-expandInventory" data-undo src="img/undo.svg" title="Undo">
							<img class="icon-edit icon-edit-sm js-expandInventory" data-done src="img/done.svg" title="Done">
							<img class="icon-edit icon-edit-sm js-expandInventory hidden" data-expand src="img/expand_content.svg" title="Detail">
							<img class="icon-edit icon-edit-sm hidden js-expandInventory" data-collapse src="img/collapse_content.svg">
						</a>
					</td>
				</tr>
			`);
			newChassis.closest('a').querySelector('.js-undoNewChassis').classList.remove('hidden');
			target.classList.add('hidden');
		} else if (undoNewChassis) {
			tInventory.querySelector('[data-id="0"]').remove();
			undoNewChassis.closest('a').querySelector('.js-newChassis').classList.remove('hidden');
			target.classList.add('hidden');
		}
	});

	inventoryTags.addEventListener("keydown", (event) => {
		const newTag = event.target.closest('.new-tag');
		if (newTag) {
			if (event.code === 'Enter') {
				event.preventDefault();
				inventoryTagsSet.add(newTag.innerText);
				fillInventoryTags(inventoryTagsSet);
			}
		}
	});

	const getOTL = (fieldsKanboard) => {
		let OTLStatus = '';
		if (!!fieldsKanboard['otl'] && fieldsKanboard['otl'] !== '') {
			OTLStatus = fieldsKanboard['otl'];
		}
		return OTLStatus;
	};

	const selectStatus = (e) => {
		e.preventDefault();
		const target = e.target;
		const selectElem = document.querySelector(`#${target.dataset.select_id}`);
		if (!!selectElem) {
			if (target.classList.contains('hold')) {
				target.classList.add('btn-secondary');
				target.classList.remove('btn-info', 'hold');

				selectElem.dataset.hold = '0';
			} else {
				target.classList.remove('btn-secondary');
				target.classList.add('btn-info', 'hold');

				selectElem.dataset.hold = '1';
			}
		}
	};

	const applyFilterTable = (e) => {
		const target = e.target;
		if (target.dataset.hold === '1') {
			target.dataset.select_value = target.value;
		} else 
		{
			target.dataset.select_value = '';
		}
		dataTableExcel.column('.column-status').search(target.value).draw();
	}

	const resetFilterTable = () => {
		dataTableExcel.column('.column-status').search('').draw();
	};

	const hideEditItems = function () {
		if (!modifyContainer.classList.contains('d-none')){
			modifyContainer.classList.add('d-none');
		}
	};

	const setAvailFormElements = (element, disableMode = false) => 
	{
		if (disableMode == false) {
			element.classList.remove('hidden');
			element.disabled = false;
		} else if (disableMode == true) {
			element.classList.add('hidden');
			element.disabled = true;
		}
	};

	const initMosaicElems = function () {
		if (showMosaicEditItems == '1') {
			mosaicForm.reset();
		}
		else {
			hideEditItems();
		}
	};

	const deviceActionMosaic = function(e) {
		e.preventDefault();
		const target = e.target;
		const mosaicRow = target.closest(`.${mosaicTableSelector}`);
		const parent_a = target.closest('a');
		let action = null;
		const tr_id = mosaicTable.row(target.closest('tr')).id();
		const device_id = tr_id.slice(tr_id.indexOf('_') + 1);

		if (target.classList.contains('icon-edit'))
		{
			action = 'modify';
		} else if (target.classList.contains('icon-delete')) {
			action = 'delete';
		} else if (target.dataset.undo != null) {
			parent_a.querySelector('[data-edit]').classList.remove('hidden');
			parent_a.querySelector('[data-done]').classList.add('hidden');
			parent_a.querySelector('[data-lock]').classList.add('hidden');
			parent_a.querySelector('[data-open]').classList.add('hidden');
			target.classList.add('hidden');
			mosaicRow.querySelectorAll('span.editable').forEach(resetEdit);
		} else if (target.dataset.done != null) {
			const args = {};
			target.closest('tr').querySelectorAll('.editable').forEach(item => {
				args[item.dataset.name] = item.textContent;
				if (item.dataset.name == 'platform') {
					args['oldPlatform'] = item.dataset.value;
				}
			});
			args['id'] = device_id;		
			args['locked'] = parent_a.dataset.locked;
			updateDevicesData(args);
			parent_a.querySelector('[data-edit]').classList.remove('hidden');
			parent_a.querySelector('[data-done]').classList.add('hidden');
			parent_a.querySelector('[data-lock]').classList.add('hidden');
			parent_a.querySelector('[data-open]').classList.add('hidden');
			target.classList.add('hidden');
			mosaicRow.querySelectorAll('span.editable').forEach(resetEdit);
		} else if (target.dataset.lock != null) {
			parent_a.dataset.locked = '0';
			mosaicRow.dataset.locked = '0';
			parent_a.querySelector('[data-open]').classList.remove('hidden');
			target.classList.add('hidden');
		} else if (target.dataset.open != null) {
			parent_a.dataset.locked = '1';
			mosaicRow.dataset.locked = '1';
			parent_a.querySelector('[data-lock]').classList.remove('hidden');
			target.classList.add('hidden');
		}
		switch (action) {
			case 'modify':
				modifyDeviceSettings({
					device_id: device_id,
					row_id: mosaicRow.id
				});
				break;
			case 'delete':
				reqDeleteDevice({
					name: mosaicRow.querySelector('.name-text').innerText,
					id: device_id
				});
				break;
		}
	};

	const deviceActionNodes = function(e, params) {
		e.preventDefault();
		const target = e.target;
		const nodesRow = target.closest('tr');
		const parent_a = target.closest('a');
		let action = null;
		const device_id = nodesRow.dataset.node_id;

		if (target.classList.contains('icon-edit'))
		{
			nodesRow.querySelectorAll('span.editable').forEach(setEdit);
			switchTableAction({
				'lockMode': 1, 
				'dataLocked': [parent_a, nodesRow],
				'shownedElems': [
					parent_a.querySelector('[data-undo]'),
					parent_a.querySelector('[data-done]'),
					parent_a.querySelector('[data-lock]'),
				],
				'hiddenElems': [
					parent_a.querySelector('[data-edit]'),
					parent_a.querySelector('[data-open]'),
				],
			});
		} else if (target.classList.contains('icon-delete')) {
			action = 'delete';
		} else if (target.dataset.undo != null) {
			switchTableAction({
				'lockMode': null, 
				'dataLocked': [],
				'shownedElems': [parent_a.querySelector('[data-edit]')],
				'hiddenElems': [
					parent_a.querySelector('[data-done]'),
					parent_a.querySelector('[data-lock]'),
					parent_a.querySelector('[data-open]'),
					target,
				],
			});
			nodesRow.querySelectorAll('span.editable').forEach(resetEdit);
		} else if (target.dataset.done != null) {
			const args = {};
			nodesRow.querySelectorAll('.editable').forEach(item => {
				args[item.dataset.name] = item.textContent;
				if (item.dataset.name == 'platform') {
					args['oldPlatform'] = item.dataset.value;
				}
			});
			args['id'] = device_id;		
			args['locked'] = parent_a.dataset.locked;
			updateInventoryData(args);
			switchTableAction({
				'lockMode': null, 
				'dataLocked': [],
				'shownedElems': [parent_a.querySelector('[data-edit]')],
				'hiddenElems': [
					parent_a.querySelector('[data-undo]'),
					parent_a.querySelector('[data-lock]'),
					parent_a.querySelector('[data-open]'),
					target,
				],
			});
			nodesRow.querySelectorAll('span.editable').forEach(resetEdit);
		} else if (target.dataset.lock != null) {
			switchTableAction({
				'lockMode': 0, 
				'dataLocked': [parent_a, nodesRow],
				'shownedElems': [parent_a.querySelector('[data-open]')],
				'hiddenElems': [target],
			});
		} else if (target.dataset.open != null) {
			switchTableAction({
				'lockMode': 1, 
				'dataLocked': [parent_a, nodesRow],
				'shownedElems': [parent_a.querySelector('[data-lock]')],
				'hiddenElems': [target],
			});
		} else if (target.closest('.comments-brief') || (target.querySelector('.comments-brief'))) {
			getComments(device_id);
		}
		switch (action) {
			case 'delete':
				reqDeleteDevice({
					name: nodesRow.querySelector('.name-text').innerText,
					table: nodesRow.dataset.table,
					id: device_id
				});
				break;
		}
	};

	const deviceKeyDown = function(e) {
		const target = e.target;
		const newTag = target.closest('.new-tag');
		if (newTag) {
			if (e.code === 'Enter') {
				e.preventDefault();
				const mosaicRow = target.closest(`.${mosaicTableSelector}`);
				const platformName = mosaicRow.querySelector('[data-name="platform"]').dataset.value;
				const groupName = mosaicRow.querySelector('[data-name="group"]').dataset.value;
				const ownerName = mosaicRow.querySelector('[data-name="owner"]').dataset.value;

				if (target.dataset.name === 'owner' && target.innerText.trim() != target.dataset.value)
				{
					titleDialogModal.innerText = 'Change Owner';
					questionDialogModal.innerText = `Do you really want to change owner from : ${target.dataset.value} to ${target.innerText.trim()}?`;
					btnDialogModal.setAttribute('modal-command', 'changeOwner');
					btnDialogModal.dataset['id'] = mosaicRow.dataset.node_id;
					btnDialogModal.dataset['locked'] = mosaicRow.dataset.locked;
					btnDialogModal.dataset['oldOwner'] = target.dataset.value;
					btnDialogModal.dataset['newOwner'] = target.innerText.trim();
					btnDialogModal.dataset['group'] = groupName;

					$('#dialogModal').modal({
						keyboard: true
					});
				} else if (target.dataset.name === 'group' && target.innerText.trim() != target.dataset.value) {
					titleDialogModal.innerText = 'Change Group';
					questionDialogModal.innerText = `Do you really want to change group from : ${target.dataset.value} to ${target.innerText.trim()}?`;
					btnDialogModal.setAttribute('modal-command', 'changeGroup');
					btnDialogModal.dataset['id'] = mosaicRow.dataset.node_id;
					btnDialogModal.dataset['locked'] = mosaicRow.dataset.locked;
					btnDialogModal.dataset['oldGroup'] = target.dataset.value;
					btnDialogModal.dataset['group'] = target.innerText.trim();;
					btnDialogModal.dataset['platform'] = platformName;

					$('#dialogModal').modal({
						keyboard: true
					});
				}
			}
		}
	};

	// const deviceActionEFCR = function(e, params) {
	// 	e.preventDefault();
	// 	const target = e.target;
	// 	const nodesRow = target.closest('tr');
	// 	const parent_t = target.closest('table');
	// 	const parent_a = target.closest('a');
	// 	let action = null;

	// 	if (target.dataset.add !== undefined)
	// 	{
	// 		dataTableEFCR.row.add({}).draw();
	// 	} else if (target.dataset.addCopy !== undefined) {
	// 		dataTableEFCR.row.add(dataTableEFCR.row(nodesRow).data()).draw();
	// 	} else if (target.dataset.delete !== undefined) {
	// 		dataTableEFCR.row(nodesRow).remove().draw();
	// 	}
	// };

	// const efcrKeyDown = function(e) {
	// 	const target = e.target;
	// 	if (e.code === 'Enter') {
	// 		e.preventDefault();
	// 		const nodeCell = target.closest('td');
	// 		if (nodeCell) {
	// 			dataTableEFCR.cell(nodeCell).data(nodeCell.textContent);
	// 		}
	// 	}
	// }

	// const efcrFocusOut = function(e) {
	// 	const target = e.target;
	// 		const nodeCell = target.closest('td');
	// 		if (nodeCell) {
	// 			dataTableEFCR.cell(nodeCell).data(nodeCell.textContent);
	// 		}
	// }

	const resetEdit = (item) => {
		item.removeAttribute('contenteditable');
		item.classList.remove('new-tag');
		item.textContent = item.dataset.value;
	};

	const setEdit = (item) => {
		item.setAttribute('contenteditable', true);
		item.classList.add('new-tag');
	};

	const switchTableAction = (params) => {
		if (params.lockMode != null) {
			params.dataLocked.forEach(item => item.dataset.locked = params.lockMode);
		}
		params.shownedElems.forEach(item => item.classList.remove('hidden'));
		params.hiddenElems.forEach(item => item.classList.add('hidden'));
	};

	const reqDeleteDevice = (deviceParams) =>{
		titleDialogModal.innerText = 'Delete node';
		questionDialogModal.innerText = `Do you really want to delete the node: ${deviceParams['name']}?`;
		btnDialogModal.setAttribute('modal-command', 'deleteDevice');
		btnDialogModal.dataset['id'] = deviceParams['id'];
		btnDialogModal.dataset['table'] = deviceParams['table'];
		$('#dialogModal').modal({
			keyboard: true
		});
	};

	const servicesImportLog = (data) =>{
		titleDialogModal.innerText = 'Import log';
		questionDialogModal.classList.add('question-dialog-import');
		questionDialogModal.innerText = `Added: ${data['new_devices']}\nModified: ${data['mod_devices']}\nSkipped: ${data['skip_devices']}\n`;
		questionDialogModal.insertAdjacentHTML('beforeend', data['rows_log'].join('<br>'));
		const hideDialogButton = btnDialogModal.closest('.modal-footer').querySelector('[data-dismiss="modal"]');
		hideDialogButton.classList.add('hidden');
		btnDialogModal.setAttribute('modal-command', 'closeImportDialog');
		$('#dialogModal').modal({
			keyboard: true
		});
	};

	const modifyDeviceSettings = ({device_id, row_id}) => {
		const rowDevice = document.querySelector(`#${row_id}`);
		rowDevice.querySelectorAll('span.editable').forEach(setEdit);
		rowDevice.querySelector('[data-edit]').classList.add('hidden');
		rowDevice.querySelector('[data-undo]').classList.remove('hidden');
		rowDevice.querySelector('[data-done]').classList.remove('hidden');
		rowDevice.querySelector('[data-lock]').classList.remove('hidden');
		rowDevice.querySelector('[data-open]').classList.add('hidden');
	};

	const confirmDialog = (e) => {
		const target = e.target;
		const modalCommand = target.getAttribute('modal-command');
		switch(modalCommand)
		{
			case 'deleteDevice':
				if (target.dataset.table == 'inventory') {
					deleteInventory(target.dataset['id']);
				} else {
					deleteDevice(target.dataset['id']);
				}
				break;
			case 'importOGPA':
				importOGPA({
					'element': target.dataset.element,
					'acivity': target.dataset.activity
				});
				break;
			case 'changeOwner':
				changeOwner({
					'id': target.dataset.id,
					'locked': target.dataset.locked,
					'oldOwner': target.dataset.oldOwner, 
					'owner': target.dataset.newOwner,
					'group': target.dataset.group,
				});
				break;
			case 'changeGroup':
				changeGroup({
					'id': target.dataset.id,
					'locked': target.dataset.locked,
					'oldGroup': target.dataset.oldGroup, 
					'group': target.dataset.group,
					'platform': target.dataset.platform,
				});
				break;
			case 'closeImportDialog':
				const hideDialogButton = target.closest('.modal-footer').querySelector('[data-dismiss="modal"]');
				hideDialogButton.classList.remove('hidden');
				questionDialogModal.classList.remove('question-dialog-import');
				break;
			case 'removeProject':
				removeProject(target.dataset.id);
				break;
		}
	};

	const deleteDevice = (deviceID) => {
		const body = {
			env: 'services',
			call: 'doDeleteDevice',
			mode: 'fast',
			id: deviceID
		};
		sendRequest('POST', requestURL, body).then((data) => {
			if (data && data.success && data.success.answer) {
				showMosaic(data.success.answer);
			}
		});
	};

	const deleteInventory = (deviceID) => {
		const body = {
			env: 'services',
			call: 'doDeleteInventory',
			id: deviceID
		};
		sendRequest('POST', requestURL, body).then((data) => {
			if (data && data.success && data.success.answer) {
				iniInventory();
			}
		});
	};

	const getComments = deviceID => {
		const body = {
			env: 'services',
			call: 'doGetComments',
			id: deviceID
		};
		sendRequest('POST', requestURL, body).then((data) => {
			showComments(deviceID, data);
		});
	};

	const changeOwner = ({id, locked, oldOwner, owner, group}) => {
		const body = {
			'env': 'services',
			'call': 'doChangeOwner',
			'id': id,
			'locked': locked,
			'oldOwner': oldOwner,
			'owner': owner,
			'group': group,
		};
		sendRequest('POST', requestURL, body).then((data) => {
			if (data && data.success && data.success.answer) {
				showMosaic(data.success.answer);
			}
		});
	};

	const changeGroup = ({id, locked, oldGroup, group, platform}) => {
		const body = {
			'env': 'services',
			'call': 'doChangeGroup',
			'id': id,
			'locked': locked,
			'oldGroup': oldGroup,
			'group': group,
			'platform': platform,
		};
		sendRequest('POST', requestURL, body).then((data) => {
			if (data && data.success && data.success.answer) {
				showMosaic(data.success.answer);
			}
		});
	};


	$('#modalTemplateUploadDialog').on('show.bs.modal', function (e) {
		formTeplateUpload.reset();
		errorMsgAutomator.style.display = "none";
		errorMsgAutomator.innerText = '';
		doGetTemplates();
	});

	$('#modalDevicesUploadDialog').on('show.bs.modal', function (e) {
		formDevicesUpload.reset();
		errorMsgDevices.style.display="none";
		errorMsgDevices.innerText='';
	});

	$('#dialogModal').on('hidden.bs.modal', function (e) {
		const target = e.target;
		const hideDialogButton = target.querySelector('[data-dismiss="modal"]');
		hideDialogButton.classList.remove('hidden');
		questionDialogModal.classList.remove('question-dialog-import');
	});

	$('#inventoryComments').on('hidden.bs.modal', function (e) {
		iniInventory();
	});
	
	function checkAllCB()
	{
		if(document.getElementById('main_checkbox').checked)
		{
			for (let check_boxes of listDevices.getElementsByClassName('check_box'))
			{
				check_boxes.checked = true;	
			}
		}
		else
		{
			for (let check_boxes of listDevices.getElementsByClassName('check_box'))
			{
				check_boxes.checked = false;
			}
		}
	}

	function getArraySelectedCbox (cboxNodes, cboxPrefix) {
		const arr_id_checked = [];
		const re = new RegExp(`${cboxPrefix}([0-9]+)`);
		for (let check_box of cboxNodes)
		{
			let match_id = check_box.id.match(re);
			if(match_id && check_box.checked)
			{
				arr_id_checked.push(match_id[1]);
			}
		}
		return arr_id_checked;
	}

	function uploadAutomatorItems ({ formParams, URL, callback = null }) {
		const formData = new FormData();
		for (let param in formParams) {
			formData.append(param, formParams[param]);	
		}
		sendFile('POST', URL, formData).then(() => {
			if (callback) {
				callback();
			}
		});
	}

	function commonAutomatorRequest ({ formParams, URL, callback = null }) {
		const formData = new FormData();
		for (let param in formParams) {
			formData.append(param, formParams[param]);	
		}
		sendRequestAutomator('POST', URL, formData).then((data) => {
			if (callback) {
				callback(data);
			}
		});
	}

	function showUsers(data) {
		if (data.success && data.success.answer) {
			clearInputsForms();
			usersList.textContent = '';
			ProjectUsersList.length = 0;
			data.success.answer.forEach((item) => {
				usersList.insertAdjacentHTML('beforeend', `
					${fillUserRights(item)}
				`);
			});
			allUsers.textContent = '';
			let idx = 1;
			ProjectUsersList.forEach((user) => {
				allUsers.insertAdjacentHTML('beforeend', `
					<input type="radio" name="select-users-all" data-user_name="${user}" id="project-user${idx}">
					<label for="project-user${idx}">${user}</label>
				`);
				idx++;
			});
		}
	}

	function showGroupsProject(data) {
		groupsUsersList.length = 0;
		if (data.success && data.success.answer) {
			groupsList.textContent = '';
			let firstGroupID = 0;

			data.success.answer.forEach((item) => {
				groupsList.insertAdjacentHTML('beforeend', `
					<OPTION value="${item.name}" data-group_id="${item.id}">${item.name}</OPTION>
					`);
				groupsUsersList.push({
					"group_id": item.id,
					"users": item.users
				});
				if (firstGroupID == 0) {
					firstGroupID = item.id;
				}
			});
			fillGroupUsers(firstGroupID);
		}
	}

	// function showProjectsList(data) {
	// 	projectsList.textContent = '';
	// 	if (data.success && data.success.answer) {
	// 		let idx = 1;
	// 		data.success.answer.forEach((item) => {
	// 			projectsList.insertAdjacentHTML('beforeend', `
	// 				<input type="radio" name="select-projects" data-project_name="${item.name}" id="opt-project-${idx}" data-project_id="${item.id}">
	// 				<label for="opt-project-${idx}">${item.name}</label>
	// 			`);
	// 			idx++;
	// 		});
	// 	}
	// 	btnProjectRemove.classList.add('d-none');
	// 	iniGroups();
	// }

	function showProjectActivity(data) {
		if (data.success && data.success.answer) {
			const pdata = data.success.answer;
			projectName.value = pdata.info.name;
			projectNumber.value = pdata.info.number;
			projectText.value = pdata.info.description;
			projectGroups.textContent = '';
			groupsIdxInProjects.length = 0;
			pdata.detail.forEach((item) => {
				const groupIdx = groupsListInProjects.findIndex(gr => gr.id === item.group_id);
				if (groupIdx >= 0) {
					groupsIdxInProjects.push(item.group_idx);
					projectGroups.insertAdjacentHTML('beforeend', `
						<div class="d-flex justify-content-between js-group-project group-draggable"  id="drag-gr-pr${groupsListInProjects[groupIdx].id}" draggable="true">
						<div>
							<input type="radio" name="select-groups-project" data-group_name="${groupsListInProjects[groupIdx].alias}" data-id="${item.id}" data-group_idx="${item.group_idx}"
							data-group_id="${groupsListInProjects[groupIdx].id}" id="opt-gr-pr${groupsListInProjects[groupIdx].id}">
							<label for="opt-gr-pr${groupsListInProjects[groupIdx].id}">${groupsListInProjects[groupIdx].alias}</label>
						</div>
						<!--<div>
							<button class="mop action-group js-group-up" type="button" title="Up">↑</button>
							<button class="mop action-group js-group-down" type="button" title="Down">↓</button>
						</div>-->
						</div>
					`);
				}
			});
			btnProjectRemove.classList.remove('d-none');
		}
	}

	function showProjectsInfo(data) {
		const visualActivityReady = '&#10003';
		projectsFullList.textContent = '';
		clearProjectActivity();
		const projectGroupsAct = {};
		if (data.success && data.success.answer) {
			data.success.answer.forEach((project) => {
				const groupIds = [];
				let totalActivities = 0;
				let finishedActivities = 0;
				let projectActivities = `
				<div class="project-band" id="project-band-${project.info.id}" data-project-number="${project.info.number}" data-project-name="${project.info.name}" data-project-description="${project.info.description}">
					<div class="project-header" data-project_name="${project.info.name}" data-project_id="${project.info.id}">
						<div class="project-overflow-cut overflow-line-1">${project.info.number}</div>
						<div class="project-overflow-cut">${project.info.name}</div>
						<div class="project-overflow-cut overflow-line-1">${project.info.user_name}</div>
					</div>
					<div class="project-info param param-25">${project.info.description}</div>
				`;
				let last_activity_status = "waiting";
				let last_activity_ready = "&nbsp;";
				let start_date = project.info.start_date ? datetimeToUSDate(project.info.start_date) : "&nbsp;";
				projectActivities += projectActivityGenerate({
						activity_id: -1,
						activity_date: start_date,
						activity_status: "ready",
						activity_ready: visualActivityReady,
						group_name: "PM"
					});
				project.detail.forEach((activity) => {
					totalActivities++;
					let activity_status = "waiting";
					let activity_ready = "&nbsp;";
					let activity_finished = 0;
					if (activity.status == 1) {
						activity_status = "process";
					} else if (activity.status == 2) {
						finishedActivities++;
						activity_status = "ready";
						activity_ready = visualActivityReady;
						activity_finished = 2;
					}
					let activity_date = "&nbsp;";
					if (activity.last_activity_date) {
						activity_date = datetimeToUSDate(activity.last_activity_date);
					}
					groupIds.push({
						id: activity.group_id,
						name: activity.group_name
					});
					projectActivities += projectActivityGenerate({
						activity_id: activity.id,
						project_id: activity.project_id,
						group_id: activity.group_id,
						ogpa_group: cTemplateGroups[activity.group_name] ?? 0,
						mor_status: (activity.group_name.toLowerCase().includes('mor')) ? '1' : '0',
						ddp_status: (activity.group_name.toLowerCase().includes('ddp')) ? '1' : '0',
						activity_date: activity_date,
						activity_status: activity_status,
						activity_ready: activity_ready,
						group_name: activity.group_name,
						activity_finished: activity_finished,
					});
					last_activity_status = activity_status;
					last_activity_ready = activity_ready;

				});
				projectActivities += projectActivityGenerate({
					activity_id: 0,
					project_id: project.info.id,
					activity_status: (totalActivities > 0 && finishedActivities ==  totalActivities) ? "ready" : "waiting",
					activity_ready: last_activity_ready,
					group_name: 'Master ZTM',
					dnone: 'invisible',
					// group_Ids: groupIds
				});
				projectActivities += `</div>`;
				projectsFullList.insertAdjacentHTML('beforeend', projectActivities);
				projectGroupsAct[project.info.id] = groupIds;
			});
		}
		document.querySelector('#projectGroupsAct').textContent = JSON.stringify(projectGroupsAct);
	}

	function projectActivityGenerate({activity_id = 0, project_id = 0, group_id = 0, ogpa_group = 0, mor_status = 0, ddp_status = 0, activity_date = '&nbsp;', activity_status, activity_ready, group_name = '', dnone = '', activity_finished = 0, group_Ids = null}) {
		return `
			<div class="project-activity" data-activity_id="${activity_id}" data-project_id="${project_id}" data-group_id="${group_id}" data-activity_finished="${activity_finished}" data-ogpa-group="${ogpa_group}" data-mor-status="${mor_status}" data-ddp-status="${ddp_status}">
				<div class="project-activity-date">${activity_date}</div>
				<div class="project-activity-graph">
						<div class="project-activity-line ${activity_status}"></div>
						<div class="project-activity-circle ${activity_status} ${dnone}"><span>${activity_ready}</span></div>
				</div>
				<div class="group_name" data-download-project>${group_name}</div>
			</div>
		`;
	}


	// function projectGroupsListGenerate(groupID, groupName, activityID) {
	// 	return `
	// 	<div class="d-flex justify-content-between js-group-project group-draggable"  id="drag-gr-pr${groupID}" draggable="true">
	// 		<div>
	// 			<input type="radio" name="select-groups-project" data-group_name="${groupName}" data-id="${activityID}" data-group_idx="${item.group_idx}"
	// 			data-group_id="${groupID}" id="opt-gr-pr${groupID}">
	// 			<label for="opt-gr-pr${groupID}">${groupName}</label>
	// 		</div>
	// 	</div>`;
	// }

	function showProjectActivityForm(data, ogpaGroup = 0) {
		formNewProject.classList.add('d-none');
		activeProjects.querySelector('legend').textContent = 'Selected project';
		projectGroupName = '';
		document.querySelector('#activityID').value = data.success.answer.detail.id;
		resetHardCodeDesign();
		displayMOPElements(false);
		if (data.success && data.success.answer) {
			let fieldProps = [];
			try {
				fieldProps = JSON.parse(data.success.answer.detail.field_json_props);
			} catch (e) {
			}
			projectGroupName = data.success.answer.detail.group_name;
			cTemplate = ogpaGroup;
			if (fieldProps.length == 0) {
				formSubmit.innerText = 'Create';
				formSubmit.dataset.projectDownload = '0';
				formSave.classList.remove('d-none');
				iniOGPA();
			} else {
				const dataObject = {
					success: {
						answer: fieldProps
					}
				};
				showActivityFields(dataObject);
				fillSelectField(selPrimeElement, data.success.answer.detail.element, true);
				fillSelectField(selActivity, data.success.answer.detail.activity, true);
				fillUploadedFiles(data.success.answer.detail.files);
				fillMultirows();
				if (data.success.answer.detail.status === 2) {
					formSubmit.dataset.projectDownload = '1';
					formSubmit.innerText = 'Download';
					formSave.classList.add('d-none');
				} else {
					formSubmit.dataset.projectDownload = '0';
					formSubmit.innerText = 'Create';
					formSave.classList.remove('d-none');
				}
			}
		}
		toggleProjectsActivityArea('show', renderMopDiv);
	}

	function showProjectDDPForm(data, ogpaGroup = 0) {
		formNewProject.classList.add('d-none');
		activeProjects.querySelector('legend').textContent = 'Selected project';
		projectGroupName = '';
		document.querySelector('#activityID').value = data.success.answer.detail.id;
		displayDDPElements(false);
		if (data.success && data.success.answer) {
			let fieldProps = [];
			try {
				fieldProps = JSON.parse(data.success.answer.detail.field_json_props);
			} catch (e) {
			}
			projectGroupName = data.success.answer.detail.group_name;
			if (fieldProps.length == 0) {
				ddpFormSubmit.innerText = 'Create';
				ddpFormSubmit.dataset.projectDownload = '0';
				ddpFormSave.classList.remove('d-none');
				iniDDP({
					"groupName": projectGroupName.toLowerCase().replaceAll(' ', ''),
					"pageName": data.success.answer.detail.group_real_name.toLowerCase()
				});
			} else {
				const dataObject = {
					success: {
						answer: fieldProps
					}
				};
				showActivityFields(dataObject);
				selGroupsDDP.value = data.success.answer.detail.element;
				fillSelectField(selActivityDDP, data.success.answer.detail.activity, true);
				fillUploadedFiles(data.success.answer.detail.files);
				fillMultirows();
				if (data.success.answer.detail.status === 2) {
					ddpFormSubmit.dataset.projectDownload = '1';
					ddpFormSubmit.innerText = 'Download';
					ddpFormSave.classList.add('d-none');
				} else {
					ddpFormSubmit.dataset.projectDownload = '0';
					ddpFormSubmit.innerText = 'Create';
					ddpFormSave.classList.remove('d-none');
				}
			}
		}
		showAllDDP.checked = true;
		showAllDDP.dispatchEvent(new Event('click'));
		toggleProjectsActivityArea('show', renderDDPDiv);
	}

	function showProjectMORForm(data, ogpaGroup = 0) {
		formNewProject.classList.add('d-none');
		activeProjects.querySelector('legend').textContent = 'Selected project';
		projectGroupName = '';
		uploadsMor.classList.add('d-none');
		if (data && data.success && data.success.answer && data.success.answer.detail) {
			fillMORFields(JSON.parse(data.success.answer.detail.field_json_props));
		}
		if (data && data.success && data.success.answer && data.success.answer.detail.status === 2) {
			swapProjectReady('ready');
		} else {
			swapProjectReady('not-ready');
		}
		toggleProjectsActivityArea('show', renderMorDiv);
	}
	function swapProjectReady(action) {
		if (action === 'ready') {
			morSubmit.dataset.projectDownload = '1';			
			morSubmit.innerText = 'Download';
			morSave.classList.add('d-none');
		} else {
			morSubmit.dataset.projectDownload = '0';
			morSubmit.innerText = 'Create';
			morSave.classList.remove('d-none');
		}
	}
	function fillMORFields(fieldProps) {
			const simpleParams = {};
			const arrayEntries = [];
			let mor_flag = '0';
			Object.entries(fieldProps).forEach(([key, value]) => {
				if (Array.isArray(value)) {
					arrayEntries.push([key, value]);
				} else {
					simpleParams[key] = value;
					if (key === 'morForReleaseFlag') {
						mor_flag = value;
					}
				}
			});
			switchMORTables(mor_flag);
			const baseElems = [];
			setTimeout(() => {
				for (const simpleParam in simpleParams) {
					const formElement = formMor.querySelector(`#${simpleParam}`);
					if (formElement) {
						formElement.value = simpleParams[simpleParam];
						if (formElement.nodeName == 'SELECT') {
							formElement.dataset.baseValue = simpleParams[simpleParam];
							baseElems.push(simpleParam);
						}
					}
				}
				morSite2Sites();
				baseElems.forEach(elementId => {
					formMor.querySelector(`#${elementId}`).value = formMor.querySelector(`#${elementId}`).dataset.baseValue;
				});
			}, 0);
			gSiteCode = morSite.value;

			const arrParts = [];
			if (arrayEntries.length > 0) {
				const rowCount = arrayEntries[0][1].length;
				for (let i = 0; i < rowCount; i++) {
					const rowObject = {};
					arrayEntries.forEach(([key, values]) => {
						rowObject[key] = values[i] !== undefined ? values[i] : null;
					});
					arrParts.push(rowObject);
				}
				tbodyMorTable.insertAdjacentHTML('beforeend', genRowParts(1, arrParts));
				tbodyMorTable.dataset.trId = countRowsByClass('.js-mor-tr-dyn') + 1;
			} else {
				let caList = caTable.filter(ca => ca.ca.includes(morCA.value));
				const rowObject = {};
				rowObject['mor_oracle'] = morProjectNum.value;
				rowObject['mor_date_required'] = datetimeToCaDate();
				rowObject['mor_site_code'] = morSite.value;
				arrParts.push(rowObject);
			}
		// }
	}

	function toggleProjectsActivityArea(commandShow, child = null) {
		const currentChild = projectsActivityArea.firstElementChild;
		if (currentChild) {
			if (currentChild.id == 'render_ddp') {
				document.querySelector('.section.templateDDP').append(currentChild);
			} else if (currentChild.id == 'render_mop') {
				document.querySelector('.section.template').append(currentChild);
			} else if (currentChild.id == 'render_mor') {
				document.querySelector('.section.mor').append(currentChild);
			}
		}
		projectsActivityArea.textContent = '';
		if (commandShow == 'show') {
			projectsActivityArea.classList.remove('d-none');
			if (!!child) {
				projectsActivityArea.append(child);
			}
		} else {
			projectsActivityArea.classList.add('d-none');
		}
	}

	function showGroupsProjectSection(data) {
		formNewProject.reset();
		groupsListInProjects.length = 0;
		if (data.success && data.success.answer) {
			data.success.answer.forEach((item) => {
				let item_id = item.id;
				if (item.sub_groups) {
					item_id = 0;
					groupsListInProjects.push({
						"id": item_id,
						"name": item.name,
						"alias": item.name,
						// "sub_groups": item.sub_groups
					});
					item.sub_groups.forEach(sub_group => {
						groupsListInProjects.push({
							"id": sub_group.id,
							"name": sub_group.name,
							"alias": sub_group.name,
						});
					});
				}
			});
		}
		fillGroupsProject(groupsListProjects);
		iniProjectsInfo();
	}

	function fillGroupsProject(groupsListFilled) {
		groupsListFilled.textContent = '';
		const fillOption = ({id, name, alias}) => {
			let dis_option = "";
			let space_sub = "&nbsp;&nbsp;&nbsp;";
			if (id == "0") {
				dis_option = "disabled";
				space_sub = "";
			}
			return `<OPTION value="${name}" data-group_id="${id}" ${dis_option}>${space_sub}${alias}</OPTION>`;
		};
		groupsListInProjects.forEach((item) => {
			// groupsListFilled.insertAdjacentHTML('beforeend', `
			// 	<OPTION value="${item.name}" data-parent_group_id="0" disabled>${item.name}</OPTION>
			// `);
			// item.sub_groups.forEach(sub_group => {
			// 	groupsListFilled.insertAdjacentHTML('beforeend', `
			// 		<OPTION value="${sub_group.name}" data-parent_group_id="${item.id}" data-group_id="${sub_group.id}">&nbsp;&nbsp;&nbsp;${sub_group.name}</OPTION>
			// 	`);
			// });
			groupsListFilled.insertAdjacentHTML('beforeend', fillOption({id: item.id, name: item.name, alias: item.alias}));
		});
	}

	function fillGroupUsers(group_id) {
		groupUsers.textContent = '';

		for (let group_obj of groupsUsersList) {
			if (group_obj.group_id == group_id) {
				if (group_obj.users) {
					let idx = 1;
					JSON.parse(group_obj.users).forEach((user) => {
						groupUsers.insertAdjacentHTML('beforeend', `
							<input type="radio" name="select-users-group" data-user_name="${user}" id="opt${idx}">
  							<label for="opt${idx}">${user}</label>
						`);
						idx++;
					});
				}
				break;
			}
		}
	}

	function fillUserRights(userRights) {
		let userName = '';
		let oneUserRights = defaultUserRights.slice();
		for (const [key, value] of Object.entries(userRights)) {
			if (key === 'user') {
				let idx = sections.indexOf(key);
				if (idx >= 0) {
					userName = value;
					oneUserRights[idx] = `<td data-${key}>${userName}</td>`;
				}
				ProjectUsersList.push(userName);
			} else if (key === 'rights') {
				value.forEach((right) => {
					let idx = sections.indexOf(right.sectionName);
					if (idx >= 0) {
						oneUserRights[idx] = `<td data-mode="${right.sectionName}" data-select="${right.accessType}">${right.accessType}</td>`;
					}
				});
				let idx = sections.indexOf('action');
				if (idx >= 0) {
					oneUserRights[idx] = `
					<td>
						<a href="#" data-userName="${userName}" data-action="delUser" title="Delete user"><img class="icon-delete" src="img/delete.svg"></a>
						<a href="#" data-userName="${userName}" data-action="setRights"><img class="icon-edit" src="img/edit.svg"></a>
					</td>`;
				}
			}
		}
		return `
			<tr data-userName="${userName}">
				${oneUserRights.reduce((res, current) => res + current, '')}
			</tr>`;
	}

	function sendDataTask(dataForm, callback, additionalParams, updateMode = false) {
		const formData = new FormData(dataForm);
		const arrData = {};
		let method = 'createTask';
		if (updateMode === true) {
			method = 'updateTaskFull';
		}
		for (let [key, value] of formData.entries()) {
			if (typeof value == 'object') continue;
			arrData[key] = value.trim();
		}
		for (let prop in additionalParams) {
			arrData[prop] = additionalParams[prop];
		}
		const body = {
			method: method,
			params: arrData,
		};
		sendRequest('POST', requestURL, body).then(callback);
	}

	//init main
	btnClearSettings.addEventListener('click', clearEditableFields);
	ticketsContainer.addEventListener('click', actionTask);
	formNewTask.addEventListener('submit', (e) => {
		e.preventDefault();
		const element = document.activeElement;
		if (element.tagName === 'BUTTON') {
			let action = element.getAttribute('data-action');
			if (action === 'add') {
				createTask(showAddedTask);
			} else if (action === 'update') {
				updateTask();
			}
		}
		
	});
	formNewTask.addEventListener('reset', (e) => {
		ticketDescription.textContent = '';
		btnUpdateTask.classList.add('d-none');
		btnAddTask.classList.remove('d-none');
		attachmentsArea.classList.add('invisible');
		btnUpdateTask.dataset['task_id'] = 0;
		btnCreateTaskFile.removeAttribute('task_id');
		taskMain_id.value = 0;
	});

	btnCreateTaskFile.addEventListener('change', (e) => {
		createTaskFileNew(e, btnCreateTaskFile, attachmentsContainer);
	});

	[attachmentsContainer, attachmentsContainerStatus, attachmentsContainerExcel].forEach(item => {
			item.addEventListener('click', attachmentsAction);
		});
	
	btnCreateTaskFileStatus.addEventListener('change', (e) => {
		let callback = null;
		if (document.activeElement.type === 'submit') {
			callback = getTaskStatus;
		}
		createTaskFileNew(e, btnCreateTaskFileStatus, attachmentsContainerStatus, callback);
	});
		
	btnCreateTaskFileExcel.addEventListener('change', (e) => {
		let callback = null;
		if (document.activeElement.type === 'submit') {
			callback = getTaskBoard;
		}
		createTaskFileNew(e, btnCreateTaskFileExcel, attachmentsContainerExcel, callback);
	});

	loadExcelData.addEventListener('change', function(e) {
		mosaicFormLoadData.requestSubmit();
	});

	loadInventory.addEventListener('change', function(e) {
		inventoryFormLoadData.requestSubmit();
	});

	loadEFCR.addEventListener('change', function(e) {
		formEFCR.requestSubmit();
	});

	[loadExcelCA,loadExcelRCPC,loadExcelSite].forEach(element => {
		element.addEventListener('change', function(e) {
			const target = e.target;
			[loadExcelCA,loadExcelRCPC,loadExcelSite].forEach(file_elem => {
				file_elem.disabled = true;
			});
			target.disabled = false;
			morType.value = target.dataset.morType;
			uploadMORLoadData.requestSubmit();
		});
	});
	[clearSite, clearCA, clearRCPC].forEach(element => {
		element.addEventListener('click', function(e) {
			const target = e.target;
			e.preventDefault();
			clearMORTable(target.id);
		});
	});

	morSelector.addEventListener('change', function(e) {
		const target = e.target;
		if (target.dataset.morType == undefined || target.dataset.morType != target.options[target.selectedIndex].dataset.morType) {
			target.dataset.morType = target.options[target.selectedIndex].dataset.morType;
			switchMORTables(target.dataset.morType);
		}
	});
	
	document.querySelector('#mor-uploads-show').addEventListener('click', (e) => {
		e.target.classList.add('d-none');
		document.querySelector('#mor-uploads-hide').classList.remove('d-none');
		uploadsMor.classList.add('showned');
	});
	document.querySelector('#mor-uploads-hide').addEventListener('click', (e) => {
		e.target.classList.add('d-none');
		document.querySelector('#mor-uploads-show').classList.remove('d-none');
		uploadsMor.classList.remove('showned');
	});

	tableUsers.addEventListener('click', actionForUsers);
	rightsForm.addEventListener('submit', (e) => {
		e.preventDefault();
		const formData = new FormData(e.target);
		let newRights = [];
		let userName = '', 
			token = {
				token_id: '',
				token_secret: '',
			};
		for (let [key, value] of formData.entries()) {
			let valueClean = value.trim();
			if (key === 'userName') {
				userName = valueClean;
				continue;
			} else if (key === 'token_id' || key === 'token_secret') {
				if (valueClean.trim().length > 30) {
					token[key] = valueClean;
				}
				continue;
			}
			newRights.push({
				pageName: capitalize(key),
				sectionName: key,
				sectionAttr: key,
				accessType: valueClean,
			});
		}
		if (token.token_id === '' || token.token_secret === '') {
			token = {
				token_id: '',
				token_secret: '',
			};
		}
		if (userName != '') {
			modRights(userName, newRights, token);
		}
	});

	newUserForm.addEventListener('reset', (e) => {
		btnAddUser.textContent = 'Add';
		newUserForm.dataset['method'] = 'addUser';
		newUsernameInput.readOnly = false;
		rightsForm.reset();
	});

	rightsForm.addEventListener('reset', (e) => {
		setRightsContainer.style.display = 'none';
	});

	formsAuth.forEach(form => {
		form.addEventListener('submit', (e) => {
			e.preventDefault();
			const dataMethod = form.dataset['method'];
			if (dataMethod) {
				const formData = new FormData(form);
				const authData = {};
				for (let [key, value] of formData.entries()) {
					authData[key] = value.trim();
				}
				authData['method'] = dataMethod;
				signIn(authData);
			}
		});
	});

	cacheForm.addEventListener('submit', function (e) {
		e.preventDefault();
		const span = this.querySelector('span');
		span.classList.add('d-none');
		const body = {
			method: 'installCacheTable',
		}
		sendRequest('POST', requestURL, body).then((data) => {
			if (data && data.success && data.success.answer) {
				span.classList.remove('d-none');
			}
		});
	});

	// init excel
	tableExcel.addEventListener('click', editExcelTask);
	inputStatus.addEventListener('change', applyFilterTable);
	btnRemove.addEventListener('click', removeTask);
	holdStatus.addEventListener('click', selectStatus);

	ticketExcelForm.addEventListener('submit', (e) => {
		e.preventDefault();
		const element = document.activeElement;
		if (element.tagName === 'BUTTON') {
			let action = element.getAttribute('data-action');
			const date_start = new Date(`${inputDate.value}T${inputTime.value}:00`);
			if (action === 'add') {
				sendDataTask(e.target, attachFileExcel, {
					'description': ticketDescriptionExcel.innerText,
					'date_started': (isNaN(date_start)) ? 0 : date_start.getTime() / 1000,
				}, false);
			} else if (action === 'update') {
				sendDataTask(e.target, getTaskBoard, {
					'description': ticketDescriptionExcel.innerText,
					'date_started': (isNaN(date_start)) ? 0 : date_start.getTime() / 1000,
				}, true);
			}
		}
	});

	ticketExcelForm.addEventListener('reset', (e) => {
		let select_value = '';
		
		attachmentsContainerExcel.textContent = '';
		btnCreateTaskFileExcel.removeAttribute('task_id');
		taskExcel_id.value = 0;
		btnUpdateTaskExcel.dataset['task_id'] = 0;
		ticketDescriptionExcel.textContent = '';
		btnUpdateTaskExcel.classList.add('d-none');
		btnUpdateTaskExcel.disabled = true;
		btnAddTaskExcel.classList.remove('d-none');
		selectTR('.task-ticket-excel');

		if (inputStatus.dataset.hold === '1') {
			select_value = inputStatus.dataset.select_value;
		} else {
			resetFilterTable();
		}

	});

	inputTitle.addEventListener('blur', (e) => {
		if (inputStatus.dataset.hold === '1') {
			inputStatus.value = inputStatus.dataset.select_value;
		}
	});


	//init status
	tableStatus.addEventListener('click', editStatusTask);
	formNewTaskStatus.addEventListener('reset', (e) => {
		const target = e.target;
		attachmentsContainerStatus.textContent = '';
		target.querySelectorAll('[data-disable_on_update="1"]').forEach(item => {
			item.readOnly = false;
			item.classList.remove('text-muted');
		});
		target.removeEventListener('input', toggleFormStatusToNew);
		btnCreateTaskFileStatus.removeAttribute('task_id');
		taskStatus_id.value = 0;
		ticketDescriptionStatus.textContent = '';
		ticketCreatorStatus.dataset['old_value'] = '';
		btnUpdateTaskStatus.classList.add('d-none');
		btnUpdateTaskStatus.disabled = true;
		btnAddTaskStatus.classList.remove('d-none');
		previousElem = null;
		selectTR('.task-ticket-status');
	});

	inputGroupRequest.addEventListener('change', function() {
		const slaveSelect = document.querySelector('#' + this.dataset['slave']);
		const projectID = this.value;
		if (slaveSelect) {
			const oldValue = slaveSelect.value;
			slaveSelect.value = '';
			slaveSelect.querySelectorAll('option').forEach((item) => {
				if (!item.disabled) {
					if (item.dataset['project'] == projectID) {
						if (oldValue == item.value) {
							slaveSelect.value = oldValue;
						}
						item.classList.remove('d-none');
					} else {
						item.classList.add('d-none');
					}
				}
			});
		}
	});

	formNewTaskStatus.addEventListener('submit', (e) => {
		e.preventDefault();

		const formData = new FormData(e.target);
		const arrData = {};
		let method = 'createTask';
		let callback = attachFileStatus;
		let updateCreator = false;

		if (taskStatus_id.value != 0 && ticketCreatorStatus.dataset['old_value'] !== ticketCreatorStatus.value) {
			updateCreator = true;
			method = 'updateCreator';
			callback = showUpdatedCreator;
		}

		for (let [key, value] of formData.entries()) {
			if (typeof value == 'object') continue;
			arrData[key] = value.trim();
		}
		arrData['description'] = ticketDescriptionStatus.innerText;
		if (taskStatus_id.value != 0 && !updateCreator) {
			arrData['version'] = 1;
		}

		const body = {
			method: method,
			params: arrData,
		};
		sendRequest('POST', requestURL, body).then(callback);
	});

	// creatorApply.addEventListener('click', (e) => {
	// 	e.preventDefault();
	// 	formNewTaskStatus.requestSubmit();
	// 	return true;
	// 	const target = e.target.closest('a');
	// 	const inputCreatorName = document.querySelector('#' + target.dataset['input_id']);
	// 	if (inputCreatorName) {
	// 		const body = {
	// 			method: 'updateCreator',
	// 			params: {
	// 				'creator': inputCreatorName.value.trim(),
	// 				'id': taskStatus_id.value,
	// 				'section': 'status'
	// 			}
	// 		};
	// 		sendRequest('POST', requestURL, body).then(showUpdatedCreator);
	// 	}
	// });

	// init automator
	listTemplates.addEventListener('click', (e) => {
		const target = e.target.closest('.template-action');
		if (target) {
			e.preventDefault();
			const {action = '', id = 0, filename = ''} = target.dataset;
			switch (action) {
				case 'delete':
					showModalDialog({
						attributes: [
							{'modal-command': 'deleteTemplate'},
							{'data-id': id},
						],
						dialogTitle: 'Delete template',
						dialogQuestion: `Do you want to delete template ${decodeURI(filename)}?`,
					});
					break;
				default:
					break;
			}
			
		}
		
	});

	// init mosaic
	mosaicForm.addEventListener('reset', (e) => {
		const target = e.target;
		target.querySelector('#mosaicNodeComments').textContent = '';
		target.querySelector('[data-action="update"]').style.display = 'none';
		target.querySelector('[data-action="add"]').style.display = '';
	});

	mosaicForm.addEventListener('submit', (e) => {
		e.preventDefault();
		const target = e.target;
		const arrData = {};
		const formData = new FormData(e.target);
		const btnAction = document.activeElement;
		if (btnAction.type === 'submit') {
			for (let [key, value] of formData.entries()) {
				if (typeof value == 'object') continue;
				arrData[key] = value.trim();
			}
			const call = (btnAction.getAttribute('data-action') === 'add') ? 'doAddDevice' : 'doApplyDeviceSettings';
			arrData['env'] = 'services';
			arrData['call'] = call;
			arrData['comments'] = target.querySelector('#mosaicNodeComments').innerText.trim();

			sendRequest('POST', requestURL, arrData).then(getMosaic);
		}
	});

	mosaicFormLoadData.addEventListener('submit', (e) => {
		e.preventDefault();
		const formData = new FormData(e.target);
		formData.append('env', 'services');
		formData.append('call', 'loadData');

		sendFile('POST', requestURL, formData).then((data) => {
			servicesImportLog(data.success.answer);
			showMosaic();
		});
	});

	inventoryFormLoadData.addEventListener('submit', (e) => {
		e.preventDefault();
		const formData = new FormData(e.target);
		formData.append('env', 'services');
		formData.append('call', 'loadInventory');

		sendFile('POST', requestURL, formData).then((data) => {
			servicesImportLog(data.success.answer);
			iniInventory();
		});
	});

	uploadMORLoadData.addEventListener('submit', (e) => {
		e.preventDefault();
		const formData = new FormData(e.target);
		formData.append('method', 'loadMORCA');
		formData.append('env', 'mor');
		sendFile('POST', requestURLMOR, formData).then((data) => {
			let morType = '';
			[loadExcelCA,loadExcelRCPC,loadExcelSite].forEach(file_elem => {
				file_elem.disabled = false;
				morType = file_elem.dataset.morType;
				if (data.success && data.success.answer) {
					document.querySelector('.mor-uploads-status').textContent = `${data.success.table} ${data.success.answer}`; 
					if (data.success.answer.toLowerCase().includes('loaded')) {
						document.querySelector('.mor-uploads-status').classList.add('bg-success');
						document.querySelector('.mor-uploads-status').classList.remove('bg-warning');
					} else {
						document.querySelector('.mor-uploads-status').textContent += '. Wrong XLSX?';
						document.querySelector('.mor-uploads-status').classList.remove('bg-success');
						document.querySelector('.mor-uploads-status').classList.add('bg-warning');
					}
				}
			});
			if (formData.get('morType') == 'rcpc') {
				getMORData('rcpc');
			}
			e.target.reset();
		});
		formMor.reset();
	});

	const removeChildElementFromCollection = (collection, selector) => {
		collection.querySelectorAll(selector).forEach(row => {
			row.remove();
		});
	};

	const setSelectItem = (collection, selector, value) => {
		let selectCollection = collection.querySelector(selector);
		let selectedIndex = null;
		for (let option of selectCollection.options) {
			if (option.value.toLowerCase() == value.toLowerCase()) {
				selectedIndex = option.index;
				break;
			}
		}
		if (selectedIndex !== null) {
			selectCollection.selectedIndex = selectedIndex;
		} else {
			selectCollection.querySelector('.editable').value = value;
			selectCollection.querySelector('.editable').textContent = value;
			selectCollection.value = value;
			selectCollection.closest('div').querySelector('.editOption').value = value;
		}
	};
	
	formEFCR.addEventListener('submit', (e) => {
		e.preventDefault();
		const formData = new FormData(e.target);
		formData.set('env', 'services');
		formData.set('call', 'loadEFCR');

		sendFile('POST', requestURL, formData).then((data) => {
			if (data.success && data.success.answer) {
				let count_rows = 1;
				const fieldset = document.querySelector(`[for="loadEFCR"]`).closest('fieldset');

				removeChildElementFromCollection(fieldset, '.multirows[data-clone="1"]');
				let row_values = fieldset.querySelector('.multirows');
				data.success.answer.forEach(item => {
					if (count_rows > 1) {
						row_values = btnAreaAppend(fieldset.querySelector('.multirows'));				
					}
					row_values.querySelector('[data-name="dipeFCRNumber"]').value = item.eFCRnumber;
					row_values.querySelector('[data-name="dipPolicyName"]').value = item.policyName;

					row_values.querySelector('[data-name="dipSourceSubnet"]').textContent = item.sourceSubnet;
					row_values.querySelector('[data-name="dipDestinationSubnet"]').textContent = item.destinationSubnet;
					row_values.querySelector('[data-name="dipPort"]').value = item.port;
					
					setSelectItem(row_values, '[data-name="dipSourceZone"]', item.sourceZone);
					setSelectItem(row_values, '[data-name="dipDestinationZone"]', item.destinationZone);
					setSelectItem(row_values, '[data-name="dipProtocol"]', item.protocol);
					setSelectItem(row_values, '[data-name="dipPHUBSites"]', item.PHUBSites);
					count_rows++;
				});
				// dataTableEFCR.clear().draw();
				// data.success.answer.forEach(item => {
				// 	dataTableEFCR.row.add({
				// 		'eFCRnumber': item.eFCRnumber,
				// 		'policyName': item.policyName,
				// 		'sourceZone': item.sourceZone,
				// 		'sourceSubnet': item.sourceSubnet,
				// 		'destinationZone': item.destinationZone,
				// 		'PHUBSites': item.PHUBSites,
				// 		'destinationSubnet': item.destinationSubnet,
				// 		'protocol': item.protocol,
				// 		'port': item.port,
				// 	});
				// });
				// dataTableEFCR.draw();
			}
		});
	});

	formInventoryComments.addEventListener('submit', e => {
		e.preventDefault();
		const formData = new FormData(e.target);
		
		formData.append('env', 'services');
		formData.append('call', 'doSetComments');
		formData.append('id', btnCommentsModal.dataset.device_id);

		const body = formToArr(formData);
		sendRequest('POST', requestURL, body).then((data) => {
			showComments(btnCommentsModal.dataset.device_id, data);
		});
		e.target.reset();
	});

	devicesAllBody.addEventListener('click', deviceActionMosaic);
	devicesAllBody.addEventListener('keydown', deviceKeyDown);
	btnDialogModal.addEventListener('click', confirmDialog);
	tInventory.addEventListener('click', (e) => {
		deviceActionNodes(e, {});
	});
	// tEFCR.addEventListener('click', (e) => {
	// 	deviceActionEFCR(e, {});
	// });
	// tEFCR.addEventListener('keydown', efcrKeyDown);
	// tEFCR.addEventListener('focusout', efcrFocusOut);
	
	const formToArr = (formData) => {
		const arrData = {};
		for (let [key, value] of formData.entries()) {
			if (typeof value == 'object') continue;
			arrData[key] = value.trim();
		}
		return arrData;
	};

	const clearAttachmentsArea = (container, attachmentsList) => {
		container.dataset.page_id = null;
		container.style.display = 'none';
		attachmentsList.textContent = '';
	};

	const setBookTitle = (bookName, book_id, container) => {
		if (bookName) {
			container.innerText = `${bookName}'s pages`;
			container.dataset.name = b64EncodeUnicode(bookName);
			container.dataset.full_name = b64EncodeUnicode(container.innerText);
			container.dataset.id = book_id;
		} else {
			container.innerText = '';
			container.dataset.name = null;
		}
	};

	const clearPageContent = (props = null) => {
		tinymce.activeEditor.setContent('');
		pageNameEdit.innerText = savedPageName;
		page_id = '0';
		clearAttachmentsArea(newAttachment, bookAttachmentsList);
		if (props && props.bookName) {
			setBookTitle(props.bookName, props.id, pagesTitle);
		}
	};

	const showOGPA = (data, extends_data) => {
		selPrimeElement.textContent = '';
		if (data && data.success && data.success.answer) {
			data.success.answer.forEach(item => {
				let selected = '';
				if (!!extends_data && extends_data['element'] === item.element) {
					selected = 'selected';
				}
				selPrimeElement.insertAdjacentHTML('beforeend', `
					<option data-id="${item.id}" value="${item.element}" ${selected}>${item.element}</option>
				`);
				if (ddpTemplate == 1) {
					const option = selGroupsDDP.querySelector(`option[value="${item.element}"]`);
					if (option) {
						const groupName = Object.keys(groupsDDP).find(k => groupsDDP[k] === item.element);
						option.dataset.id = `${item.id}`;
						if (extends_data.groupName.toLowerCase() === groupName.toLowerCase()) {
							selGroupsDDP.value = item.element;
						}
					}
				}
			});
			try {
				if (activity !== '') {
					selPrimeElement.dataset.activity = (typeof extends_data === 'undefined' || extends_data['activity'] === undefined) ? '' : extends_data['activity'];
				}
			} catch (e) {
				location.reload();
			}
			if (data.success.answer.length == 0) {
				showOGPAActivity(null);
				// patch for uknown groups in projects
				formAdmin.querySelectorAll('[data-ctemplate]').forEach( item => {
					item.value = projectGroupName;
					if (tTemplate != 0) {
						const key = Object.keys(cTemplateGroups).find(k => cTemplateGroups[k] === 3);
						item.value = key;
					}
				});
				return false;
			}
			if (ddpTemplate == 1) {
				selGroupsDDP.dispatchEvent(new Event('change'));
			} else {
				selPrimeElement.dispatchEvent(new Event('change'));
			}
		} else {
			selPrimeElement.insertAdjacentHTML('beforeend', `
				<option value="" selected></option>
			`);
		}
		return true;
	};

	const showOGPAActivity = (data, extends_data = {}) => {
		let activity = selActivity;
		if (getOGPANum() == ogpaDDP) {
			activity = selActivityDDP;
		}
		activity.textContent = '';
		if (data && data.success && data.success.answer) {
			data.success.answer.forEach(item => {
				let selected = '';
				if (extends_data['activity'] === item.element) {
					selected = 'selected';
				}
				activity.insertAdjacentHTML('beforeend', `
					<option data-id="${item.id}" value="${item.element}" ${selected}>${item.element}</option>
				`);
			});
			// if (data.success.answer.length == 0) {
			// 	return false;
			// }
		} else {
			activity.insertAdjacentHTML('beforeend', `
				<option value="" selected></option>
			`);
			// return false;
		}
		if (formSubmit.dataset.projectDownload !== '1') {
			activity.dispatchEvent(new Event('change'));
		}
	};

	const showActivityFields = (data) => {
		let projectNumberElem = projectNumberActivity;
		let projectNameElem = projectNameActivity;
		if (ddpTemplate == 1) {	
			projectNumberElem = ddpProjectNumber;
			projectNameElem = ddpProjectName;
		}
		formFields.reset();
		formFieldsDDP.reset();
		setProjectProps(projectNumberElem, null, false);
		setProjectProps(projectNameElem, null, false);
		projectNumberActivity.removeAttribute('readonly');
		projectNameActivity.removeAttribute('readonly');
		document.querySelectorAll('fieldset.hidden').forEach(item => {
			if (adminEnabled && !item.classList.contains('js-hard-code-design')) {
				item.classList.remove('hidden');
			} else {
				item.classList.add('hidden');
			}
		});
		showRenderOnlyElements();
		// document.querySelectorAll('.renderOnly').forEach(item => {
		// 	if (!item.classList.contains('js-hard-code-design')) {
		// 		setAvailFormElements(item, !!adminEnabled);
		// 	} else {
		// 	}
		// });

		efcrFields.value = "";
		const efcrFieldsArr = [];

		document.querySelectorAll('.js-eFCR-view').forEach(item => {
			if (templateDip) {
				item.querySelectorAll('input').forEach(inputElem => {
					inputElem.disabled = false;
					if (inputElem.type != 'hidden') {
						inputElem.classList.add(inputSelectorClass);
					}
					if (inputElem.dataset['efcr'] == "1") {
						efcrFieldsArr.push(inputElem.name);
					}
				});
			} else {
				item.querySelectorAll('input').forEach(inputElem => {
					inputElem.disabled = true;
					if (inputElem.type != 'hidden') {
						inputElem.classList.remove(inputSelectorClass);
					}
				});
			}
		});
		document.querySelectorAll('.js-eFCR2-view').forEach(item => {
			if (templateDip) {
				item.querySelectorAll('input').forEach(inputElem => {
					inputElem.disabled = false;
					if (inputElem.type != 'hidden') {
						inputElem.classList.add(inputSelectorClass);
					}
				});
				item.querySelectorAll('textarea').forEach(inputElem => {
					inputElem.disabled = false;
					if (inputElem.type != 'hidden') {
						inputElem.classList.add(inputSelectorClass);
					}
				});
			} else {
				item.querySelectorAll('input').forEach(inputElem => {
					inputElem.disabled = true;
					if (inputElem.type != 'hidden') {
						inputElem.classList.remove(inputSelectorClass);
					}
				});
				item.querySelectorAll('textarea').forEach(inputElem => {
					inputElem.disabled = true;
					if (inputElem.type != 'hidden') {
						inputElem.classList.remove(inputSelectorClass);
					}
				});
			}

		});
		efcrFields.value = JSON.stringify(efcrFieldsArr);
		if (data && data.success && data.success.answer) {
			data.success.answer.forEach(({groupID, hidden, fields, disabled=false}) => {
				try {
					const group = document.querySelector(`#${groupID}`);
					try {
						const checkbox = group.querySelector("input[type='checkbox']");
						checkbox.checked = hidden ? false : true;
						checkbox.dataset.ini_data = checkbox.checked;
					} catch (e) {
					}
					if (group) {
						fields.forEach(field => {
							const fieldIn = document.querySelector(`#${field.fieidID}`);
							if (field) {
								fieldIn.value = field.default;
								if (fieldIn.name == fieldIn.id + '[]') {
									try {
										const row_values = JSON.parse(field.default);
										//skip first row
										row_values.shift();
										fieldsMultirows.push({
											id: field.fieidID,
											values: row_values
										});
									} catch (e) {
									}
								}
								if (fieldIn.type != 'hidden') {
									fieldIn.classList.add(inputSelectorClass);
								}
							}
						});
						if ((adminEnabled && !group.classList.contains('renderOnly')) || 
						(!hidden && !group.classList.contains('js-hard-code-design'))) {
							group.classList.remove('hidden');
						} else {
							group.classList.add('hidden');
							if (disabled) {
								group.disabled = true;
							}
						}
					}
				} catch (e) {
				}
			});
		}
		if (!!hardCodeDesign[gActivityName] && !adminEnabled && (document.title == 'Roaming FCR' || document.title == 'eFCR')) {
			showHardCodeDesign(hardCodeDesign[gActivityName].split(','));
		} else if (document.title == documentProperties.cSDEPingtest.title || 
			document.title == documentProperties.cSDEBundle.title
		) {
			showHardCodeDesign(hardCodeDesign['Capacity Upgrade'].split(','));
			// documentProperties
		}
		[formAdmin, formAdminDDP].forEach(form => {
			fillCTemplateFields(form);
		});
		checkInputsData(`.${inputSelectorClass}`);
		if (projectsMode == 1) {
			setProjectProps(projectNumberElem, projectBriefData.querySelector('#project-brief-number').value);
			setProjectProps(projectNameElem, projectBriefData.querySelector('#project-brief-name').value);
			// projectNumberActivity.value = projectBriefData.querySelector('#project-brief-number').value;
			// projectNameActivity.value = projectBriefData.querySelector('#project-brief-name').value;
			// projectNumberActivity.setAttribute('readonly', '');
			// projectNameActivity.setAttribute('readonly', '');
			formAdmin.querySelectorAll('[data-ctemplate]').forEach( item => {
				item.value = projectGroupName;
			});
		}
		document.querySelector('#ddpRevisionDate').value = datetimeToUSDate();
	};
	/**
	 * * @param {DOM} item - DOM-element
	 * @param {string} value - Initial value
	 * @param {boolean} readonly - set field to RO
	 */
	const setProjectProps = (item, value, readonly = true) => {
		if (readonly) {
			item.value = value;
			item.setAttribute('readonly', '');
		} else {
			item.removeAttribute('readonly');
		}
	};

	const fillCTemplateFields = (targetForm) => {
		targetForm.querySelectorAll('[data-ctemplate]').forEach( item => {
			if (cTemplate) {
				item.value = item.dataset.ctemplate.trim();
			} else if (tTemplate) {
				item.value = item.dataset.ttemplate.trim();
			}
			else {
				item.value = item.dataset.default.trim();
			}
		});
	};

	const fillSelectField = (selectElement, selectValue, needToClear = false) => {
		if (needToClear) {
			selectElement.textContent = '';
		}
		// groupsName
		selectElement.insertAdjacentHTML('beforeend', `
			<option value="${selectValue}" selected>${selectValue}</option>
		`);
	};

	const fillUploadedFiles = (filesArr) => {
		filesArr.forEach(file_ => {
			const file_input = document.querySelector(`#${file_.target}`);
			if (file_input) {
				const file_span = file_input.closest('fieldset').querySelector(`[data-file-id='${file_.target}']`);
				if (file_span) {
					file_span.textContent = file_span.textContent + 'File uploaded: ' + file_.orig_name + ' ';
				}
			}
		});
	};

	const resetUploadedFiles = () => {
		document.querySelectorAll('.js-project-files').forEach(file_span => {
			file_span.textContent = '';
		});
	};

	const fillMultirows = () => {
		fieldsMultirows.forEach(row => {
			const elem = document.querySelector(`#${row.id}`);
			if (elem) {
				row.values.forEach(row_values => {
					btnAreaAppend(elem, row_values);
				});
			}
		});
	};

	const showChassisTags = (data) => {
		inventoryTagsSet.clear();
		if (data && data.success && data.success.answer) {
			data.success.answer.forEach(({id, tag}) => {
				inventoryTagsSet.add(tag);
			});
		}
		fillInventoryTags(inventoryTagsSet);
	};

	const iniOGPA = (extends_data = '') => {
		const body = {
			method: 'getOGPA',
			ogpa_group: getOGPANum(),
		};
		sendRequest('POST', requestURLTemplate, body).then((data) => {
			showOGPA(data, extends_data);
		});
	};
	const iniOGPAActivity = (primeElemID, extends_data = '') => {
		const body = {
			method: 'getOGPAActivity',
			value: primeElemID
		};
		sendRequest('POST', requestURLTemplate, body).then((data) => {
			showOGPAActivity(data, extends_data);
		});
	};

	function getOGPANum() {
		let ogpaNum = 0;
		if (tTemplate == 1) {
			ogpaNum = 3;
		} else if (ddpTemplate == 1) {
			ogpaNum = ogpaDDP;
		} else {
			ogpaNum = cTemplate;
		}
		return ogpaNum;
	}

	const getActivityFields = (activityID) => {
		resetHardCodeDesign();
		const body = {
			method: 'getActivityFields',
			id: activityID
		};
		sendRequest('POST', requestURLTemplate, body).then((data) => {
			showActivityFields(data);
		});
	};

	const iniProjects = () => {
		const body = {
			method: 'getProjectsList',
		};
		sendRequest('POST', requestURLProject, body).then(iniGroups);
	};

	const iniProjectsInfo = () => {
			const body = {
			method: 'getProjectsActivityAll',
		};
		sendRequest('POST', requestURLProject, body).then(showProjectsInfo);
	}

	const iniGroups = () => {
		const body = {
			method: 'getAvailGroupsList',
		};
		sendRequest('POST', requestURLProject, body).then(showGroupsProjectSection);
	};

	const iniInventory = () => {
		inventoryMode = 1;
		dataTableInventory.ajax.reload();
	};

	const iniMOR = async (addParams) => {
		formMor.reset();
		await iniMORTables();
		sendRequest('POST', requestURLMOR, {
			method: 'getMORUserGroups',
			env: 'mor',
		}).then((data) => {
			for (const group of data.success.answer.groups) {
				const groupName = (addParams.groupName === undefined || addParams.groupName === false) ? 'sde' : addParams.groupName.toLowerCase();
				if (groupName === group.group.toLowerCase().replaceAll(' ', '')) {
					// selMorGroup.insertAdjacentHTML('beforeend', `
					// 	<OPTION value="${group.id}" data-group-id="${group.id}" selected>${group.group}</OPTION>
					// `);
					// selMorGroup.value = group.group;
					morGroupID.value = group.id;
					morGroupID.defaultValue = group.id;
					break;
				}
            }
			// resetSelect(selMorGroup);
			// selMorGroup.dispatchEvent(new Event('change'));
			morGroupID.dispatchEvent(new Event('change'));
		});
	};

	async function iniMORTables() {
		morSite.textContent = '';
		const body = {
			method: 'getMORData',
			env: 'mor',
			value: 'site'
		};
		await sendRequest('POST', requestURLMOR, body).then((data) => {
			siteTable = data.success.answer.slice();
			for (const site of siteTable) {
                morSite.insertAdjacentHTML('beforeend', `
                    <OPTION value="${site.site}-${site.site_code}" data-id="${site.id}">${site.site}-${site.site_code}</OPTION>
                `);
            };
            morSite.value = '';
		});
		body.value = 'ca';
		await sendRequest('POST', requestURLMOR, body).then((data) => {
			caTable = data.success.answer.slice();
            morCA.value = '';
		});
		// body.value = 'rcpc';
		// await sendRequest('POST', requestURLMOR, body).then((data) => {
		// 	rcpcTable = data.success.answer.slice();
		// });
		await getMORData('rcpc');
	}
	async function getMORData(table_type) {
		const body = {
			method: 'getMORData',
			env: 'mor',
			value: table_type
		};
		await sendRequest('POST', requestURLMOR, body).then((data) => {
			if(table_type == 'rcpc') {
				rcpcTable = data.success.answer.slice();
			}
		});
	}

	/**
	 * * @param {string} elementName - elementName
	 */
	function clearMORTable(elementName) {
		const body = {
			method: 'clearMORTable',
			env: 'mor',
			value: elementName
		};
		sendRequest('POST', requestURLMOR, body).then((data) => {
			console.log(data);
		});
	}

	const resetSelect = (formSelect) => {
		// if (formSelect.length > 1) {
			formSelect.value = '';			
		// }
	};

	const iniDDP = (addParams) => {
		const body = {
			method: 'setOGPADDP',
			ogpa_group: getOGPANum(),
			value: Object.values(groupsDDP)		
		};
		sendRequest('POST', requestURLTemplate, body).then((data) => {
			showOGPA(data, addParams);
		});
	};

	const switchMORTables = (mor_id, raiseMorSiteEvent = true) => {
		while (morInnerBody.firstChild) {
			morInnerBody.removeChild(morInnerBody.firstChild);
		}
		switch (mor_id) {
			case '0':
				morInnerBody.append(morForOthers.content.cloneNode(true));
				morForReleaseFlag.value = '0';
				break;
			case '1':
				morInnerBody.append(morForRelease.content.cloneNode(true));
				morForReleaseFlag.value = '1';
				break;
		}
		morSite2Sites();
	};

	const getChassisTags = (chassis_id) => {
		const body = {
			method: 'getChassisTags',
			id: chassis_id,
		};
		sendRequest('POST', requestURLTemplate, body).then((data) => {
			showChassisTags(data);
		});
	};

	const setChassisTags = (chassis_id) => {
		const body = {
			method: 'setChassisTags',
			id: chassis_id,
			value: [...inventoryTagsSet],
		};
		sendRequest('POST', requestURLTemplate, body).then((data) => {
			showChassisTags(data);
		});
	};

	const delElement = (method, callback, value) => {
		const body = {
			method: method,
			value: value,
			ogpa_group: getOGPANum(),
		};
		sendRequest('POST', requestURLTemplate, body).then(callback);
	};

	const checkTextValue = (value) => {
		return !(value == undefined || value.trim() == '');
	};

	const chgBtnType = (elem, arrayProps) => {
		for (const [key, value] of Object.entries(arrayProps)) {
			if (typeof value === "object") {
				for (const [key_, value_] of Object.entries(value)) {
					elem[key][key_] = value_;
				}                    
			} else {
				elem[key] = value;
			}
		}
	};

	const switchToNew = (elem, editableName = '') => {
		elem.classList.remove('pressed');
		const elem_name_id = `#${elem.dataset.elem_name_id}`,
			btn_new_id = `#${elem.dataset.btn_new_id}`;
		document.querySelector(elem_name_id).value = editableName;
		chgBtnType(document.querySelector(btn_new_id), {
			dataset: {
				'type': 'new',
			},
			'textContent': 'Add new',
		});
	};

	const switchToMod = (elem, editableName) => {
		elem.classList.add('pressed');
		const elem_name_id = `#${elem.dataset.elem_name_id}`,
			btn_new_id = `#${elem.dataset.btn_new_id}`;
		
		document.querySelector(elem_name_id).value = editableName;
		chgBtnType(document.querySelector(btn_new_id), {
			dataset: {
				'type': 'mod',
			},
			'textContent': 'Change',
		});
	};

	const switchBtnMode = ({elem, newMode, editableName, btnType, btnText}) => {
		if (newMode === 1) {
			elem.classList.remove('pressed');
		} else {
			elem.classList.add('pressed');
		}
		const elem_name_id = `#${elem.dataset.elem_name_id}`,
			btn_new_id = `#${elem.dataset.btn_new_id}`;
		document.querySelector(elem_name_id).value = editableName;
		chgBtnType(document.querySelector(btn_new_id), {
			dataset: {
				'type': btnType,
			},
			'textContent': btnText,
		});
	};

	const submitAdminForm = (adminForm, activityID, projects_obj = {}) => {
		setMultirowsParam(adminForm);
		let fieldGroups = [];
		formAdmin.querySelectorAll('.renderData').forEach(item => {
			let fieldsArr = [];
			const field_name = item.dataset['value_name'];
			fieldsArr.push({
				"fieidID": field_name,
				"fieldName": field_name,
				"default": item.value,
			});
			fieldGroups.push({
				fields: fieldsArr
			});
		});
		fieldGroups.push({
			fields: [{
				"fieidID": 'docTitle',
				"fieldName": 'docTitle',
				"default": 'Zero Touch MOP (ZTM)',
			}]
		});
		adminForm.querySelectorAll('fieldset:not(.renderOnly)').forEach(fieldset => {
			let fieldGroup = {};
			fieldGroup.groupID = fieldset.id;
			fieldGroup.hidden = 0;
			fieldGroup.disabled = false;
			let fieldsArr = [];
			for (let fieldEl of fieldset.elements) {
				if (fieldEl.tagName === 'INPUT' || 
					fieldEl.tagName === 'SELECT' || 
					fieldEl.tagName === 'TEXTAREA') {
					let fieldValue = fieldEl.value;
					if (fieldEl.type === 'checkbox') {
						fieldGroup.hidden = fieldEl.checked ? 0 : 1;
						if (fieldEl.classList.contains('js-pinned') && fieldGroup.hidden) {
							fieldGroup.disabled = true;
						}
						continue;
					}
					if (fieldEl.classList.contains('renderOnly')) {
						continue;
					}
					fieldsArr.push({
						"fieidID": fieldEl.id,
						"fieldName": fieldEl.name,
						"default": fieldValue,
					});
				}
			}
			fieldGroup.fields = fieldsArr;
			fieldGroups.push(fieldGroup);
		});
		if (!!projects_obj['mode']) {
			const body = prepareChangeProjectBody({
				project_id: projects_obj['project_id'],
				group_id: projects_obj['group_id'],
				element: selPrimeElement.value,
				activity: selActivity.value,
				fieldGroups: fieldGroups
			});
			if (ddpTemplate == 1) {
				body.element = selGroupsDDP.value;
				body.activity = selActivityDDP.value;
			}
			if (!!projects_obj['target_date']) {
				body.group_fields.target_date = projects_obj['target_date'];
				// body.group_fields.save = 1;
			}
			if (!!projects_obj['reset']) {
				body.group_fields.field_json_props = [];
				body.element = '';
				body.activity = '';
			}
			sendRequest('POST', requestURLProject, body).then((data) => {
				if (data && data.success && data.success.answer && data.success.answer.detail) {
					const projectActId = data.success.answer.detail.id;
					let files_upload_list = [];
					if (ddpTemplate == 1) {
						files_upload_list = [...filesDDP];
					} else {
						files_upload_list = [...filesDIP];
					}
					files_upload_list.forEach(element => {
						const fileInput = document.querySelector(`#${element}`);
						let sequence = 0;
						if (projectActId && fileInput && fileInput.files.length > 0) {
							Array.from(fileInput.files).forEach(file => {
								const formData = new FormData();
								formData.append(element, file);
								formData.append('id', data.success.answer.detail.project_id);
								formData.append('activity_id', projectActId);
								formData.append('method', 'addFileToActivity');
								formData.append('target', element);
								formData.append('target', element);
								formData.append('sequence', sequence);
								sendFile('POST', requestURLProject, formData);
								sequence++;
							});
						}
					});

				}
				iniProjectsInfo();
			});	
		} else {
			const body = {
				method: 'setActivityFields',
				value: fieldGroups,
				id: activityID,
			};
			sendRequest('POST', requestURLTemplate, body).then((data) => {
				showActivityFields(data);
			});
		}
	};

	function prepareChangeProjectBody({project_id, group_id, element = null, activity = null, fieldGroups}) {
		const bodyObj = {
			method: 'changeProjectActivity',
			id: project_id,
			group_id: group_id,
			element: element,
			activity: activity,
			group_fields: {
				field_json_props: fieldGroups
			}
		}
		return bodyObj;
	}

	const submitRenderForm = async (renderForm, gActivityID, complexDoc = 0) => {
		formAdmin.querySelectorAll('.renderData').forEach(item => {
			const field_name = item.dataset['value_name'];
			let added_input = renderForm.querySelector(`input[name="${field_name}"]`);
			if (!added_input) {
				added_input = document.createElement("input");
				added_input.name = field_name;
				added_input.type = "hidden";
				renderForm.append(added_input);
			}
			added_input.value = item.value;
		});

		document.querySelector('#complexDoc').value = complexDoc;
		document.querySelector('#projectFileNumber').value = projectFileNumber;
		document.querySelector('#counterMode').value = gCounterMode;
		document.querySelector('#activityID').value = gActivityID;
		document.querySelector('#projectGroupName').value = projectGroupName;
		document.querySelector('#projectDocsList').value = JSON.stringify(projectDocsList);
			
		// const rows_object = {}
		// renderForm.querySelectorAll("[data-parent='self']").forEach(item => {
		// 	const rows_arr = [];
		// 	item.closest('fieldset').querySelectorAll('.multirows').forEach(row_inputs => {
		// 		const one_row = {};
		// 		row_inputs.querySelectorAll('input').forEach(ceil_input => {
		// 			if (ceil_input.name !== '') {
		// 				one_row[ceil_input.dataset['name']] = ceil_input.value;
		// 			}
		// 		});
		// 		row_inputs.querySelectorAll('select').forEach(ceil_input => {
		// 			one_row[ceil_input.dataset['name']] = ceil_input.value;
		// 		});
		// 		row_inputs.querySelectorAll('textarea').forEach(ceil_input => {
		// 			one_row[ceil_input.dataset['name']] = ceil_input.value.split('\n').filter(function(str) { return str.trim().length > 6 ? true : false});
		// 		});
		// 		rows_arr.push(one_row);
		// 	});
		// 	const item_name = item.dataset.id;
		// 	rows_object[item_name] = rows_arr;
		// 	item.closest('fieldset').querySelector(`#${item_name}`).value = JSON.stringify(rows_object[item_name]);
		// });
		setMultirowsParam(renderForm);
		setImpactedNCTList();
		if (complexDoc == 1) {
			const formData = new FormData(renderForm);
			const data = await sendFile('POST', requestURLRender, formData);
			if (data && data.success && data.success.answer) {
				projectFileNumber = parseInt(data.success.answer.projectFileNumber);
				projectDocsList.push(data.success.answer.storedFile);
			}
			return data;
		} else {
			renderForm.submit();
		}
		formSubmit.classList.remove('edit');
	};
	const setMultirowsParam = (renderForm) => {
		const rows_object = {};
		renderForm.querySelectorAll("[data-parent='self']").forEach(item => {
			const rows_arr = [];
			item.closest('fieldset').querySelectorAll('.multirows').forEach(row_inputs => {
				const one_row = {};
				row_inputs.querySelectorAll('input').forEach(ceil_input => {
					if (ceil_input.name !== '') {
						one_row[ceil_input.dataset['name']] = ceil_input.value;
					}
				});
				row_inputs.querySelectorAll('select').forEach(ceil_input => {
					one_row[ceil_input.dataset['name']] = ceil_input.value;
				});
				row_inputs.querySelectorAll('textarea').forEach(ceil_input => {
					one_row[ceil_input.dataset['name']] = ceil_input.value.split('\n').filter(function(str) { return str.trim().length > 6 ? true : false});
				});
				rows_arr.push(one_row);
			});
			const item_name = item.dataset.id;
			rows_object[item_name] = rows_arr;
			item.closest('fieldset').querySelector(`#${item_name}`).value = JSON.stringify(rows_object[item_name]);
		});
	};

	const checkInputsData = (inputsSelector, setIni = true) => {
		totalInputs = 0;
		changedInputs = 0;
		document.querySelectorAll(inputsSelector).forEach(item => {
			if (item.type !== 'hidden' && item.type !== 'file' && item.name !== '' && !(item.closest('fieldset').disabled))
			{
				totalInputs++;
				if (setIni) {
					item.dataset.ini_data = item.value.trim().substring(0, 20);
				}
				if (item.value.trim() !== '') {
					changedInputs++;
				}
			}
		});
		const progress = Math.trunc((changedInputs / totalInputs) * 100);
		divCounter.style.width = `${progress}%`;
		divCounter.innerText = `${progress}% (${changedInputs} of ${totalInputs})`;
		setImpactedNCTList();
	};

	const setImpactedNCTList = () => {
		function createNCTForItem(fieldSet, ...itemSelector) {
			let NCTList = '';
			let impactedSites = new Set();
			for (let item of itemSelector) {
				fieldSet.querySelectorAll(item).forEach(foundValue => {
					if (foundValue.value.trim() != '') {
						impactedSites.add(foundValue.value);
					} 
				});
			}
			for (const site of impactedSites) {
				NCTList += site + '\n';
			}
			return NCTList;
		}

		let impactedSites = new Set();
		if (document.title == 'eFCR') {
			impactedNCT.value = '';
			const fieldset = document.querySelector('.js-eFCR2-view');
			fieldset.querySelectorAll('select[data-name="dipPHUBSites"]').forEach(phubsite => {
				if (phubsite.value.trim() != '') {
					impactedSites.add(phubsite.value);
				} 
			});
			for (const site of impactedSites) {
				impactedNCT.value += site + '\n';
			}
		} else if (document.title == documentProperties.cSDEPingtest.title || 
			document.title == documentProperties.cSDEBundle.title) {
			const fieldset = document.querySelector('.js-cSDEPingTest-view');
			impactedNCT.value = createNCTForItem(fieldset, 'select[data-name="rcbin_node"]', 'select[data-name="csde_node"]');
		}
	};

	const resetHardCodeDesign = () => {
		for (const value of Object.values(hardCodeDesign)) {
			const classesHide = value.split(',');
			classesHide.forEach(item => {
				try {
					const fieldset = document.querySelector(`.${item.trim()}`);
					setAvailFormElements(fieldset, true);
				} catch (e) {
				}
			});
		}
	};

	const showHardCodeDesign = (classesList) => {
		classesList.forEach(item => {
			try {
				const fieldset = document.querySelector(`.${item.trim()}`);
				setAvailFormElements(fieldset, false);
			} catch (e) {
			}
		});
	};

	const showSuperUserElems = () => {
		visibleSuperOnly.forEach(item => {
			item.classList.remove('hidden');
		});
	};

	const hideSuperUserElems = () => {
		visibleSuperOnly.forEach(item => {
			item.classList.add('hidden');
		});	
	}

	const showRequestError = (errorMessage) => {
		containerError.innerText = errorMessage;
		containerError.classList.remove('d-none');
	}

	const importOGPA = ({element, acivity}) => { 
		const formData = new FormData(formAdmin);
		formData.append('method', 'importFromJSON');
		formData.append('primeElement', element);
		formData.append('acivity', acivity);

		sendFile('POST', requestURLTemplate, formData).then((data) => {
			showActivityFields(data);
		});

	};

	const fillInventoryTags = (tags) => {
		inventoryTags.textContent = '';
		for (let tag of tags) {
			inventoryTags.insertAdjacentHTML('beforeend', `
				<span class="inventory-tag" data-tag="${tag}">${tag}
					<a href="#" class="delete-tag">x</a>
				</span>
			`);
		}
		inventoryTags.insertAdjacentHTML('beforeend', `
			<span class="inventory-tag new-tag" contenteditable>&nbsp;</span>
		`);
	};

	formAdmin.addEventListener('reset', (e) => {
		const target = e.target;
	});

	[formReset, ddpFormReset].forEach(element => {
		element.addEventListener('click', (e) => {
			resetProject = true;
	}	);
	});

	formFields.addEventListener('reset', (e) => {
		// setTimeout(() => {
			const target = e.target;
			resetMultirows(target);
			// target.querySelectorAll('fieldset').forEach(fieldset => {
			// 	removeChildElementFromCollection(fieldset, '.multirows[data-clone="1"]');
			// 	fieldset.querySelectorAll("[data-parent='self']").forEach(ceil => {
			// 		ceil.value = 1;
			// 		fieldset.querySelector(`#${ceil.dataset.id}`).value = "";
			// 	})
			// });
			fieldsMultirows.length = 0;
			formSubmit.classList.remove('edit');
			showAll.checked = false;
			if (projectsMode == 1 && resetProject) {
				submitAdminForm(target, gActivityID, {
					'mode': 1,
					'reset': 1,
					'project_id': activityProjectID,
					'group_id': activityGroupID
				});
				formSave.classList.remove('d-none');
			}
			resetProject = false;
		// }, 0);
		resetUploadedFiles();
	});
	formFieldsDDP.addEventListener('reset', (e) => {
		const target = e.target;
		resetMultirows(target);
		fieldsMultirows.length = 0;
		formSubmit.classList.remove('edit');
		showAllDDP.checked = false;
		if (projectsMode == 1 && resetProject) {
			submitAdminForm(target, gActivityID, {
				'mode': 1,
				'reset': 1,
				'project_id': activityProjectID,
				'group_id': activityGroupID
			});
			ddpFormSave.classList.remove('d-none');
		}
		resetProject = false;
	});

	const resetMultirows = (formElement) => {
		formElement.querySelectorAll('fieldset').forEach(fieldset => {
			removeChildElementFromCollection(fieldset, '.multirows[data-clone="1"]');
			fieldset.querySelectorAll("[data-parent='self']").forEach(ceil => {
				ceil.value = 1;
				fieldset.querySelector(`#${ceil.dataset.id}`).value = "";
			})
		});
	};

	function showRenderOnlyElements() {
		document.querySelectorAll('.renderOnly').forEach(item => {
			if (!item.classList.contains('js-hard-code-design')) {
				setAvailFormElements(item, !!adminEnabled);
			} else {
			}
		});
	}

	morReset.addEventListener('click', (e) => {
		formMor.reset();
		if (projectsMode == 1) {
			const body = prepareChangeProjectBody({
				project_id: activityProjectID,
				group_id: activityGroupID,
				element: '',
				activity: '',
				fieldGroups: []
			});
			sendRequest('POST', requestURLProject, body).then((data) => {
			});
			swapProjectReady('not-ready');
		}
	});

	formMor.addEventListener('reset', (e) => {
		setTimeout(() => {
			resetMORForm();
		}, 0);
	});

	morSend.addEventListener('click', (e) => {
		if (formMor.reportValidity()) {
			formMor.requestSubmit();
			const link = document.createElement("a");
			link.href =`mailto:niw.boms@rci.rogers.com?subject=${morCA.value} - ${morSelector.value}&cc=wirelinedataengineer@rci.rogers.com`;
			link.click();
			link.remove();
		}
	});
	morSave.addEventListener('click', async (e) => {
		const workForm = e.target.closest('form');
		morSubmit.dataset.projectDownload = 0;
		if (workForm && workForm.reportValidity() && projectsMode != 1) {
			saveMORData(workForm, null);
		}
	});
	morSubmit.addEventListener('click', async (e) => {
		e.preventDefault();
		const workForm = e.target.closest('form');
		if (e.target.innerText == 'Create' && projectsMode == 1 && morSubmit.dataset.projectDownload === '0') {
			saveMORData(workForm, e.target);
			return;
		} else if (projectsMode == 1 && morSubmit.dataset.projectDownload === '1') {
			formMor.requestSubmit();
		}
		else if (workForm && workForm.reportValidity()) {
			if (e.target.innerText == 'Create') {
				formMor.requestSubmit();				
			} else {
			}
		}
	});
	/**
	 * * @param {object} projectActivities - The data key to find.
	*/
	function getProjectDocs(projectActivities) {
		const body = {
			method: 'getProjectDocs',
			groups: projectActivities,
		}
		downloadFileWithDynamicForm(requestURLProject, body, 'POST');
	}
	function saveMORData(formFilled, createBtn = null, targetDate = null) {
		if (formFilled.reportValidity()) {
			try {
				const formData = new FormData(formFilled);
				const data = {};

				for (let [key, value] of formData.entries()) {
					if (key.endsWith('[]')) {
						const cleanKey = key.slice(0, -2);
						
						if (!data[cleanKey]) {
							data[cleanKey] = formData.getAll(key);
						}
					} else {
						data[key] = value;
					}
				}
				const fieldGroups = JSON.stringify(data);
				if (projectsMode == 1) {
					const body = prepareChangeProjectBody({
						project_id: activityProjectID,
						group_id: activityGroupID,
						element: '',
						activity: '',
						fieldGroups: data
					});
					if (createBtn == null) {
						body.group_fields.target_date = targetDate;
					}
					sendRequest('POST', requestURLProject, body).then((data) => {
						if (createBtn !== null) {
							createBtn.innerText = 'Download';
							createBtn.dataset.projectDownload = 1;
							morSave.classList.add('d-none');
						}
						iniProjectsInfo();
					});	
				} else {
					sendRequest('POST', requestURLMOR, {
						method: 'saveMORData',
						value: fieldGroups,
						id: morGroupID.value,
						env: 'mor',
					}).then((data) => {
					});
				}
				
			} catch (e) {
				console.error(e);
			}
		}
	}
	function resetMORData(group_id) {
		sendRequest('POST', requestURLMOR, {
			method: 'resetMORData',
			id: group_id,
			env: 'mor',
		}).then((data) => {
		});
	}
	function resetMORForm() {
		morCA.value = '';
		morSite.value = '';
		gProjectNumber = 0;
		gSiteCode = 0;
		saveMor.disabled = true;
		morSubmit.dataset.projectDownload = 0;
		// addMORToProject.disabled = true;
		morForReleaseFlag.value = '0';
		morDelRow.dataset.trId = '0';
		// morSelector.dispatchEvent(new Event('change'));
		morDateSubmitted.value = datetimeToCaDate();
		if (tbodyMorTable) {
			tbodyMorTable.dataset.trId = 0;
			tbodyMorTable.querySelectorAll(`.js-mor-tr-dyn`).forEach(element => {
				element.remove();
			});
		}
		morCollectParts.value = '0';
	}

	formFields.addEventListener('submit', (e) => {
		e.preventDefault();
		const target = e.target;
		if (adminEnabled) {
			submitAdminForm(target, gActivityID);
		} else if (projectsMode == 1 && formSubmit.dataset.projectDownload === '0') {
			submitAdminForm(target, gActivityID, {
				'mode': 1,
				'project_id': activityProjectID,
				'group_id': activityGroupID
			});
		} else if (projectsMode == 1 && formSubmit.dataset.projectDownload === '1') {
			getProjectDocs([{
				'activityId': document.querySelector('#activityID').value,
				'activityType': 'DIP',
			}]);		
		} else {
			submitRenderForm(target, gActivityID);
		}
	});
	formFieldsDDP.addEventListener('submit', (e) => {
		e.preventDefault();
		const target = e.target;
		if (adminEnabled) {
			submitAdminForm(target, gActivityID);
		} else if (projectsMode == 1 && ddpFormSubmit.dataset.projectDownload === '0') {
			submitAdminForm(target, gActivityID, {
				'mode': 1,
				'project_id': activityProjectID,
				'group_id': activityGroupID
			});
		} else if (projectsMode == 1 && ddpFormSubmit.dataset.projectDownload === '1') {
			getProjectDocs([{
				'activityId': document.querySelector('#activityID').value,
				'activityType': 'DDP',
			}]);
		} else {
			submitRenderForm(target, gActivityID);
		}
	});

	formFields.addEventListener('focusout', (e) => {
		e.preventDefault();
		const target = e.target;
		if (target.classList.contains(inputSelectorClass)) {
			try {
				if (target.value.trim().substring(0, 20) != target.dataset.ini_data.trim().substring(0, 20))
				{
					formSubmit.classList.add('edit');
					checkInputsData(`.${inputSelectorClass}`, false);
				}
			} catch (e) {
			}
		}
	});
	formFields.addEventListener('click', (e) => {
		const target = e.target;
		if (target.type === "checkbox" && target.dataset.ini_data !== target.checked) {
			formSubmit.classList.add('edit');
		}
	});

	btnNewPrimeElem.addEventListener('click', (e) => {
		e.preventDefault();
		const target = e.target;
		if (!checkTextValue(newPrimeElem.value)) {
			return false;
		}
		
		let methodName = 'addPrimeElement';
		let id = 0;
		if (target.dataset['type'] === 'mod') {
			methodName = 'modPrimeElement';
			id = target.dataset.prime_elem_id;
		}

		const body = {
			method: methodName,
			value: newPrimeElem.value,
			ogpa_group: getOGPANum(),
			id: id,
		};
		sendRequest('POST', requestURLTemplate, body).then((data) => {
			if (data && data.success && data.success.answer) {
				showOGPA(data, {'element':newPrimeElem.value});
				newPrimeElem.value = '';
			}
		});
	});

	btnEditPrimeElem.addEventListener('click', (e) => {
		e.preventDefault();
		const target = e.target.closest('button');
		if (target.classList.contains('pressed')) {
			switchToNew(target, '');
		} else {
			switchToMod(target, selPrimeElement.value);
		}
	});

	[btnEditActivity,btnEditActivityDDP].forEach(btnEditActivity => {
		btnEditActivity.addEventListener('click', (e) => {
			e.preventDefault();
			const target = e.target.closest('button');
			const selectActivity = target.closest('.selectActivity').querySelector('select');
			if (target.classList.contains('pressed')) {
				switchBtnMode({
					elem: target,
					newMode: 1,
					editableName: '', 
					btnType: 'new', 
					btnText: 'Add new'});
			} else {
				switchBtnMode({
					elem: target,
					newMode: 0,
					editableName: selectActivity.value, 
					btnType: 'mod', 
					btnText: 'Change'});
			}
		});
	});

	btnNewActivity.addEventListener('click', (e) => {
		e.preventDefault();
		const target = e.target;
		addNewActivity(newActivity, target);
	});

	btnNewActivityDDP.addEventListener('click', (e) => {
		e.preventDefault();
		const target = e.target;
		addNewActivity(newActivityDDP, target);
	});

	function addNewActivity(activityField, btnNewActivityElem) {
		if (!checkTextValue(activityField.value)) {
			return false;
		}

		let methodName = 'addActivity';
		let id = 0;
		if (btnNewActivityElem.dataset['type'] === 'mod') {
			methodName = 'modActivity';
			id = target.dataset.id;
		}

		const body = {
			method: methodName,
			value: activityField.value,
			id: id,
			parentId: btnNewActivityElem.dataset.prime_elem_id
		};
		sendRequest('POST', requestURLTemplate, body).then((data) => {
			if (data && data.success && data.success.answer) {
				showOGPAActivity(data, {'activity':activityField.value});
				activityField.value = '';
			}
		});
	}

	selPrimeElement.addEventListener('change', (e) => {
		e.preventDefault();
		const target = e.target;
		try {
			const id = target.options[target.selectedIndex].dataset.id;
			btnNewActivity.dataset.prime_elem_id = id;
			btnNewActivityDDP.dataset.prime_elem_id = id;
			btnNewPrimeElem.dataset.prime_elem_id = id;
			gPrimeElementID = id;
			const activity = target.dataset.activity;
			switchToNew(btnEditPrimeElem);
			iniOGPAActivity(id, {'activity':activity});
		} catch (e) {
			console.error(e);
			iniOGPAActivity(0);
			showActivityFields(null);
		}
	});
	selGroupsDDP.addEventListener('change', (e) => {
		e.preventDefault();
		const target = e.target;
		const id = target.options[target.selectedIndex].dataset.id;
		btnNewActivityDDP.dataset.prime_elem_id = id;
		gPrimeElementID = id;
		iniOGPAActivity(id);
	});

	[selActivity,selActivityDDP].forEach(selectActivity => {
		selectActivity.addEventListener('change', (e) => {
			e.preventDefault();
			const target = e.target;
			const btnNewActivity_ = target.closest('.selectActivity').querySelector('.js-btnNewActivity');
			const newActivity_ = target.closest('.selectActivity').querySelector('.js-newActivity');
			const btnEditActivity_ = target.closest('.selectActivity').querySelector('.js-btnEditActivity');
			
			let id = 0;
			try {
				id = target.options[target.selectedIndex].dataset.id;
				btnNewActivity_.dataset.id = id;
			} catch (e) {
			}
			gActivityID = id;
			gActivityName = target.value;
			newActivity_.value = '';
			switchBtnMode({
				elem: btnEditActivity_,
				newMode: 1,
				editableName: '', 
				btnType: 'new', 
				btnText: 'Add new'});
			getActivityFields(id);
		});
	});

	groupsList.addEventListener('change', (e) => {
		e.preventDefault();
		const target = e.target;
		fillGroupUsers(target.options[target.selectedIndex].dataset.group_id);
	});

	const comboSelectChange = (e) => {
		const target = e.target;
		const parent = target.closest('div');
		const parent_row = parent.closest('.multirows');
		const input_elem = parent.querySelector(`.editOption`);
		if (target.options[target.selectedIndex].classList.contains('editable')) {
			input_elem.classList.remove('hidden');
			input_elem.addEventListener('keyup', (e) => {
				target.options[target.selectedIndex].value = input_elem.value;
				target.options[target.selectedIndex].textContent = input_elem.value;
				target.value = input_elem.value;
			});
		} else {
			input_elem.classList.add('hidden');
		}
		if (target.options[target.selectedIndex].value === 'ICMP') {
			parent_row.querySelector(`[data-name='${target.dataset.port}']`).value = '';
		}
	};

	comboSelect.forEach(element => {
		element.addEventListener('change', comboSelectChange); 
	});

	// selMorGroup.addEventListener('change', (e) => {
	morGroupID.addEventListener('change', (e) => {
		const target = e.target;
		const group_id = target.value;
		const body = {
			method: 'getMORData',
			env: 'mor',
			value: 'savedData',
			id: group_id
		};
		formMor.reset();
		sendRequest('POST', requestURLMOR, body).then((data) => {
			if (data && data.success && data.success.answer && data.success.answer[0] && data.success.answer[0].field_json_props) {
				fillMORFields(JSON.parse(data.success.answer[0].field_json_props));
			}
		});	
	});

	btnDelPrimeElement.addEventListener('click', (e) => {
		e.preventDefault();
		delElement('delPrimeElement', showOGPA, selPrimeElement.value);
	});

	[btnDelActivity, btnDelActivityDDP].forEach(element => {
		element.addEventListener('click', (e) => {
			e.preventDefault();
			const target = e.target;
			const selectActivity = target.closest('.selectActivity').querySelector('select');
			const id = selectActivity.options[selectActivity.selectedIndex].dataset.id;
			delElement('delActivity', showOGPAActivity, id);
		});
	});

	[showAll, showAllDDP].forEach(element => {
		element.addEventListener('click', (e) => {
			if (e.target.checked) {
				document.querySelectorAll('fieldset.hidden').forEach(item => {
					if (!item.classList.contains('js-hard-code-design'))
					{
						item.classList.remove('hidden');
						item.classList.add('showned');
					}
				});
			} else {
				document.querySelectorAll('fieldset.showned').forEach(item => {
					item.classList.add('hidden');
					item.classList.remove('showned');
				});
			}
		});
	});

	const btnAreaAppend = (target, fieldsValues = null) => {
		const fieldset = target.closest('fieldset');
		const row = fieldset.querySelector("[data-parent='self']");
		let row_prime;
		let copyArea = false;
		if (target.dataset.copy !== undefined) {
			row_prime = target.closest('.multirows');
			copyArea = true;
		} else {
			row_prime = fieldset.querySelector('.multirows');
		}
		const new_row = row_prime.cloneNode(true);
		row.value = parseInt(row.value) + 1;
		new_row.dataset.clone = 1;
		new_row.querySelectorAll('input').forEach(item => {
			item.name = `${item.dataset.name}_${row.value}`;
			item.id = item.name;
			if (!copyArea) {
				const field_val = (fieldsValues !== null && fieldsValues[item.dataset.name] !== undefined) ? fieldsValues[item.dataset.name] : ''
				item.value = field_val;
				item.dataset.ini_data = field_val;
			}
		});
		new_row.querySelectorAll('textarea').forEach(item => {
			item.name = `${item.dataset.name}_${row.value}`;
			item.id = item.name;
			if (!copyArea) {
				item.textContent = '';
				item.dataset.ini_data = '';
			}
		});
		new_row.querySelectorAll('select').forEach(item => {
			item.name = `${item.dataset.name}_${row.value}`;
			item.id = item.name;
			if (copyArea) {
				item.selectedIndex = row_prime.querySelector(`[data-name="${item.dataset.name}"]`).selectedIndex;
			}
			item.dataset.ini_data = item.options[item.selectedIndex].value;
		});
		const cloneButton = new_row.querySelector('[data-copy]');
		if (cloneButton !== null) {
			cloneButton.dataset.copy = parseInt(cloneButton.dataset.copy) + 1;
			cloneButton.addEventListener('click', (e) => {
				btnAreaAppend(e.target);
			});
		}
		new_row.querySelectorAll('.combo-select').forEach(element => {
			element.addEventListener('change', comboSelectChange);
			element.dispatchEvent(selectCnange);
		});
		fieldset.append(new_row);
		fieldset.append(fieldset.querySelector('.ceil-btns'));
		checkInputsData(`.${inputSelectorClass}`, false);
		return new_row;
	};

	btnsCeilAreaAppend.forEach(item => {
		item.addEventListener('click', (e) => {
			btnAreaAppend(e.target);
		});
	});

	btnsCeilAreaRemove.forEach(item => {
		item.addEventListener('click', (e) => {
			const fieldset = e.target.closest('fieldset');
			const cloned_rows = fieldset.querySelectorAll("[data-clone='1']");
			if (cloned_rows.length) {
				cloned_rows[cloned_rows.length - 1].remove();
			}
			checkInputsData(`.${inputSelectorClass}`, false);
		});
	});

	$calendar.datepicker({
		format: 'yyyy-mm-dd',
		todayHighlight: true,
		title: 'Target Date'
	});
	$ddpCalendar.datepicker({
		format: 'yyyy-mm-dd',
		todayHighlight: true,
		title: 'Target Date'
	});

	$('#formSave').on('click', function () {
		$wrapper.toggle();
	});
	$('#ddpFormSave').on('click', function () {
		$ddpWrapper.toggle();
	});

	$calendar.on('changeDate', function (e) {
		const date = e.format('yyyy-mm-dd');
		onDateSelected(date, formFields);
		$wrapper.hide();
	});
	$ddpCalendar.on('changeDate', function (e) {
		const date = e.format('yyyy-mm-dd');
		onDateSelected(date, formFieldsDDP);
		$ddpWrapper.hide();
	});

	function onDateSelected(date, formFields_) {
		submitAdminForm(formFields_, gActivityID, {
			'mode': 1,
			'target_date': date,
			'project_id': activityProjectID,
			'group_id': activityGroupID
		});
	}

	function initDynamicCalendars() {
		// 1. Инициализируем ВСЕ календари на странице с общим классом .js-datepicker
		$('.js-datepicker').datepicker({
			format: 'yyyy-mm-dd',
			todayHighlight: true,
			title: 'Target Date'
		});

		// 2. Единый обработчик клика для всех кнопок переключения
		$(document).on('click', '.js-calendar-trigger', function () {
			if (projectsMode != 1) {
				return false;
			}
			const targetSelector = $(this).data('target');
			$(targetSelector).toggle();
		});

		// 3. Единый обработчик выбора даты для всех календарей
		$(document).on('changeDate', '.js-datepicker', function (e) {
			const $this = $(this);
			const date = e.format('yyyy-mm-dd');
			
			// Получаем имя переменной полей из data-form-fields
			const fieldsVarName = $this.data('form-fields');
			
			// Безопасно получаем значение переменной из глобальной области (window)
			const currentFormFields = window[fieldsVarName];

			if (currentFormFields) {
				// onDateSelected(date, currentFormFields);
				if (currentFormFields.elements['saveMOR']) {
					saveMORData(currentFormFields, null, date);
				}
			}

			// Находим родительский wrapper и скрываем его
			$this.closest('.js-calendar-wrapper').hide();
		});
	}

	function genRowParts(trId, arrParts = []) {
		const isEmpty = !Array.isArray(arrParts) || arrParts.length === 0;
		const items = isEmpty ? [{}] : arrParts;
		
		return items.map((item, index) => {
			// Updated ID calculation: simple addition with index
			const currentTrId = trId + index;
			
			/**
			 * Helper function to safely retrieve values from the item object.
			 * If the original array was empty, always returns an empty string.
			 * * @param {string} key - The data key to find.
			 * @param {string} defaultValue - Value to return if key is missing.
			 */
			const val = (key, defaultValue = "") => {
				if (isEmpty) return defaultValue; 
				return (item[key] !== undefined ? item[key] : defaultValue);
			};

			return `
			<tr class="js-mor-tr-dyn" data-tr-id="${currentTrId}">
				<td><input type="text" class="mor js-mor-rcpc" name="mor_rcpc[]" value="${val('mor_rcpc')}" required></td>
				<td><input type="text" class="mor js-mor-vendor-name" name="mor_vendor_name[]" value="${val('mor_vendor_name')}" required></td>
				<td>
					<div class="mor-vendor-part-container">
						<input type="text" class="mor js_vendor_part" name="mor_vendor_part[]" value="${val('mor_vendor_part')}">
						<ul class="mor-part-autocomplete mor-part-list d-none"></ul>
					</div>
				</td>
				<td><input type="text" class="mor js-mor-part-descr" name="mor_part_descr[]" value="${val('mor_part_descr')}"></td>
				<td><input type="text" class="mor" name="mor_quantity[]" value="${val('mor_quantity')}" required></td>
				<td><input type="text" class="mor" name="mor_uom[]" value="${val('mor_uom', 'EA')}" required></td>
				<td><input type="text" class="mor js-mor-oracle" name="mor_oracle[]" value="${val('mor_oracle')}" required></td>
				<td><input type="text" class="mor" name="mor_task[]" value="${val('mor_task')}" required></td>
				<td><input type="text" class="mor js-mor-site-code" name="mor_site_code[]" value="${val('mor_site_code')}" required></td>
				<td><input type="text" class="mor js-mor-date-required" name="mor_date_required[]" value="${val('mor_date_required')}" required></td>
				<td><input type="text" class="mor" name="mor_org[]" value="${val('mor_org')}"></td>
				<td><input type="text" class="mor" name="mor_supplier_notes[]" value="${val('mor_supplier_notes')}"></td>
			</tr>`;
		}).join('');
	}

	function countRowsByClass(className) {
		return document.querySelectorAll(className).length;
	}

	function collectArrParams(trId, collectStr) {
		const row = document.querySelector(`.js-mor-tr-dyn[data-tr-id='${trId}']`);
		if (!row) {
			return;
		}
		const inputs = row.querySelectorAll('input');
		const namesArray = Array.from(inputs).map(input => {
			return input.name.replace('[]', '');
		});
		collectStr.value = JSON.stringify(namesArray);
	}
	
	mor_requestor.addEventListener('change', (e) => {
		const fillMorContact = (element, value) => {
			if (element.value.trim() == '') {
				element.value = value;
			}
		};
		switch (morForReleaseFlag.value) {
			case '1':
				fillMorContact(formMor.querySelector('#mor_project_contact_from'), e.target.value.trim());
				fillMorContact(formMor.querySelector('#mor_project_contact_to'), e.target.value.trim());
				break;
			case '0':
				fillMorContact(formMor.querySelector('#mor_project_contact'), e.target.value.trim());
				break;
		}
	});
	morSite.addEventListener('change', (e) => {
		morSite2Sites();
	});

	function morSite2Sites() {
		const target = morSite;
		try {
			if (target.options[target.selectedIndex] !== undefined) {
				const id = parseInt(target.options[target.selectedIndex].dataset.id, 10);
				const siteIdx = siteTable.findIndex(site => parseInt(site.id, 10) === id);
				document.querySelector('#mor_region').value = siteTable[siteIdx].region;
				switch (morForReleaseFlag.value) {
					case '1':
						document.querySelector('#mor_site_from').innerHTML = target.innerHTML;
						document.querySelector('#mor_site_from').value = '';
						document.querySelector('#mor_site_to').innerHTML = target.innerHTML;
						document.querySelector('#mor_site_to').value = '';
						break;
					case '0':
						document.querySelector('#mor_site_address').value = siteTable[siteIdx].address;
						document.querySelector('#mor_site_address2').value = siteTable[siteIdx].address;
						document.querySelector('#mor_city').value = siteTable[siteIdx].site;
						document.querySelector('#mor_province').value = siteTable[siteIdx].province;
						document.querySelector('#mor_country').value = siteTable[siteIdx].country;
						break;
				}
				// mor_requestor.dispatchEvent(new Event('change'));
			}
		} catch (e) {
			console.error(e);
		}
		gSiteCode = target.value;
	}

	morAddRow.addEventListener('click', (e) => {
		if (gSiteCode != 0) {
			let trId = (tbodyMorTable.dataset.trId !== undefined) ? parseInt(tbodyMorTable.dataset.trId, 10) : 1;
			tbodyMorTable.insertAdjacentHTML('beforeend', genRowParts(trId));
			tbodyMorTable.dataset.trId = trId + 1;
			const morTRDyn = tbodyMorTable.querySelector(`.js-mor-tr-dyn[data-tr-id='${trId}']`);
			if (morTRDyn) {
				morTRDyn.querySelector('.js-mor-oracle').value = morProjectNum.value;
				morTRDyn.querySelector('.js-mor-site-code').value = gSiteCode;
				morTRDyn.querySelector('.js-mor-date-required').value = datetimeToCaDate();
				if (morCollectParts.value == '0') {
					collectArrParams(trId, morCollectParts);
				}
			}
		}
	});

	morDelRow.addEventListener('click', (e) => {
		let trId = (morDelRow.dataset.trId !== undefined) ? parseInt(morDelRow.dataset.trId, 10) : 0;
		const morTRDyn = tbodyMorTable.querySelector(`.js-mor-tr-dyn[data-tr-id='${trId}']`);
		if (morTRDyn) {
			morTRDyn.remove();
			morDelRow.dataset.trId = 0;
		}
	});

	morTable.addEventListener('input', (e) => {
		const target = e.target;
		const morTRDyn = target.closest('.js-mor-tr-dyn');
		if (morTRDyn) {
			const morPartList = morTRDyn.querySelector('.mor-part-list');
			if (target.classList.contains('js_vendor_part') && target.value.trim() != '') {
				// morPartList.textContent = '';
				// let partList = rcpcTable.filter(rcpc => rcpc.supplier_part.includes(target.value.trim().toUpperCase()));
				// console.log('Total rcpc: ' + rcpcTable.length);
				// console.log('Match: ' + partList.length);
				// let li_count = 0;
				// partList.forEach(item => {
				// 	const li = document.createElement('li');
				// 	li.textContent = item.supplier_part;
				// 	li.dataset.id = item.id;
				// 	li.addEventListener('click', (e) => {
				// 		target.value = e.target.textContent;
				// 		const id = parseInt(e.target.dataset.id, 10);
				// 		const rcpcIdx = rcpcTable.findIndex(rcpc => parseInt(rcpc.id, 10) === id);
				// 		morTRDyn.querySelector('.js-mor-rcpc').value = rcpcTable[rcpcIdx].rcpc;
				// 		morTRDyn.querySelector('.js-mor-vendor-name').value = rcpcTable[rcpcIdx].supplier;
				// 		morTRDyn.querySelector('.js-mor-part-descr').value = rcpcTable[rcpcIdx].descr;		
				// 		morPartList.classList.add('d-none'); 
				// 	});
				// 	morPartList.append(li);
				// });
				// morPartList.classList.remove('d-none');
				// console.log('Showned: ' + morPartList.childNodes.length);
				// Навешиваем событие клика ОДИН раз на сам список (делегирование)
				morPartList.addEventListener('click', (e) => {
					const li = e.target.closest('li');
					if (!li) return;
					target.value = li.textContent;
					const id = Number(li.dataset.id);
					const selectedItem = rcpcTable.find(rcpc => Number(rcpc.id) === id);
					if (selectedItem) {
						morTRDyn.querySelector('.js-mor-rcpc').value = selectedItem.rcpc;
						morTRDyn.querySelector('.js-mor-vendor-name').value = selectedItem.supplier;
						morTRDyn.querySelector('.js-mor-part-descr').value = selectedItem.descr;
					}
					morPartList.classList.add('d-none'); 
				});
				const query = target.value.trim().toUpperCase();
				const partList = rcpcTable.filter(rcpc => rcpc.supplier_part.includes(query));
				const fragment = document.createDocumentFragment();
				partList.forEach(item => {
					const li = document.createElement('li');
					li.textContent = item.supplier_part;
					li.dataset.id = item.id;
					fragment.append(li);
				});
				morPartList.textContent = '';
				morPartList.append(fragment);
				if (partList.length > 0) {
					morPartList.classList.remove('d-none');
				} else {
					morPartList.classList.add('d-none');
				}
			} else if (target.classList.contains('js-mor-oracle') && target.value.trim() != '') {
				morProjectNum.value = target.value.trim();
			} else {
				morPartList.textContent = '';
				morPartList.classList.add('d-none'); 
			}
		}
	});

	// morCA.addEventListener('input', (e) => {
	// 	const target = e.target;
	// 	const caValue = target.value.trim().toUpperCase();
	// 	if (caValue !== '') {
	// 		let caList = caTable.filter(ca => ca.ca.includes(caValue));
	// 		morCAList.textContent = '';
	// 		caList.forEach(item => {
	// 			const li = document.createElement('li');
	// 			li.textContent = item.ca;
	// 			li.dataset.id = item.id;
	// 			li.addEventListener('click', (e) => {
	// 				target.value = e.target.textContent;
	// 				const id = parseInt(e.target.dataset.id, 10);
	// 				const caIdx = caTable.findIndex(ca => parseInt(ca.id, 10) === id);
	// 				mor_ProjectName.value = caTable[caIdx].project_name;
	// 				morApprovingMgr.value = caTable[caIdx].project_owner;
	// 				morProjectNum.value = caTable[caIdx].project_num;
	// 				morCAList.classList.add('d-none');
	// 			});
	// 			morCAList.append(li);
	// 		});
	// 		morCAList.classList.remove('d-none');
	// 	} else {
	// 		morCAList.classList.add('d-none');
	// 	}
	// });
	morCAList.addEventListener('click', (e) => {
		const li = e.target.closest('li');
		if (!li) return;
		morCA.value = li.textContent;
		const id = Number(li.dataset.id);
		const selectedCA = caTable.find(ca => Number(ca.id) === id);

		if (selectedCA) {
			mor_ProjectName.value = selectedCA.project_name;
			morApprovingMgr.value = selectedCA.project_owner;
			morProjectNum.value = selectedCA.project_num;
		}
		morCAList.classList.add('d-none');
	});

	morCA.addEventListener('input', (e) => {
		const target = e.target;
		const caValue = target.value.trim().toUpperCase();
		if (caValue === '') {
			morCAList.textContent = '';
			morCAList.classList.add('d-none');
			return;
		}
		const caList = caTable.filter(ca => ca.ca.includes(caValue));
		if (caList.length === 0) {
			morCAList.textContent = '';
			morCAList.classList.add('d-none');
			return;
		}
		const fragment = document.createDocumentFragment();

		caList.forEach(item => {
			const li = document.createElement('li');
			li.textContent = item.ca;
			li.dataset.id = item.id;
			fragment.append(li);
		});
		morCAList.textContent = '';
		morCAList.append(fragment);
		morCAList.classList.remove('d-none');
	});

	morTable.addEventListener('click', (e) => {
		const target = e.target;
		const morTRDyn = target.closest('.js-mor-tr-dyn');
		if (morTRDyn) {
			morDelRow.dataset.trId = morTRDyn.dataset.trId
		}
	});

	morInnerBody.addEventListener('change', (e) => {
		const target = e.target.closest('select');
		if (target && morForReleaseFlag.value == '1') {
			try {
				const id = parseInt(target.options[target.selectedIndex].dataset.id, 10);
				const siteIdx = siteTable.findIndex(site => parseInt(site.id, 10) === id);
				if (target.id == 'mor_site_from') {
					document.querySelector('#mor_site_address_from').value = siteTable[siteIdx].address;
				} else if (target.id == 'mor_site_to') {
					document.querySelector('#mor_site_address_to').value = siteTable[siteIdx].address;
				}
			} catch (e) {
				console.error(e);
			}
		}
	});

	clearInputsForms();
	iniInterface();
    initDynamicCalendars();
	holdStatus.click();
});