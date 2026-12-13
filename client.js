
  let incomeChart;
  let balanceChart;
  let lastProjectionRows = [];
  let lastSensitivityResults = [];

  // Paste your private Render server URL here after deployment.
  // Example: const API_BASE_URL = "https://your-render-service-name.onrender.com";
  // Leave blank only if the front end and server are fhosted on the same domain.
  const API_BASE_URL = "https://retirement-planner-tpyr.onrender.com";


  const defaults = {
    useIncomeAdjustments: "use",
    useLumpSums: "use",
    useEconomicEvents: "use",
    householdMode: "couple",
    p1RetirementAge: 65,    p1CurrentAge: 35,    p1LifeExpectancy: 90,
    p1CurrentAgeMonth: 0,
    p1RetirementAgeMonth: 0,
    p1LifeExpectancyMonth: 0,    p1RRSPSavings: 100000,
    p1TFSASavings: 50000,
    p1RRIFConversionAge: 71,
    p1RRIFConversionAgeMonth: 0,
    p1NonRegisteredBalance: 0,
    p1RRSPContribution: 500,
    p1TFSAContribution: 500,
    p1CPPIncome: 12000,
    p1CPPStartAge: 65,
    p1CPPStartAgeMonth: 0,
    p1OASIncome: 9000,
    p1OASStartAge: 65,
    p1OASStartAgeMonth: 0,
    p1DBPension: 0,
    p1OtherIncome: 0,
    p1OtherStartAge: 65,
    p1OtherStartAgeMonth: 0,
    p1OtherEndAge: 105,
    p1OtherEndAgeMonth: 0,
    p1EmploymentIncome: 75000,
    p1LifeInsuranceAmount: 0,
    p1LifeInsuranceStartAge: 18,
    p1LifeInsuranceEndAge: 80,
    p1LifeInsuranceBeneficiary: "survivor",
    p2RetirementAge: 65,
    p2RetirementAgeMonth: 0,
    p2CurrentAge: 35,
    p2CurrentAgeMonth: 0,
    p2LifeExpectancy: 92,
    p2LifeExpectancyMonth: 0,
    p2RRSPSavings: 100000,
    p2TFSASavings: 50000,
    p2RRIFConversionAge: 71,
    p2RRIFConversionAgeMonth: 0,
    p2NonRegisteredBalance: 0,
    p2RRSPContribution: 500,
    p2TFSAContribution: 500,
    p2CPPIncome: 12000,
    p2CPPStartAge: 65,
    p2CPPStartAgeMonth: 0,
    p2OASIncome: 9000,
    p2OASStartAge: 65,
    p2OASStartAgeMonth: 0,
    p2DBPension: 0,
    p2OtherIncome: 0,
    p2OtherStartAge: 65,
    p2OtherStartAgeMonth: 0,
    p2OtherEndAge: 105,
    p2OtherEndAgeMonth: 0,
    p2EmploymentIncome: 75000,
    p2LifeInsuranceAmount: 0,
    p2LifeInsuranceStartAge: 18,
    p2LifeInsuranceEndAge: 80,
    p2LifeInsuranceBeneficiary: "survivor",
    desiredIncome: 9000,
    desiredIncomeFrequency: "monthly",
    incomeView: "beforeTax",
    survivorIncomeNeed: 80,
    chartFrequency: "monthly",
    chartTaxView: "beforeTax",
    dollarView: "constant",
    contributionFrequency: "monthly",
    province: "ON",
    returnRate: 5,
    postRetirementReturnRate: 4,
    investmentManagementFee: 1,
    surplusHandling: "spend",
    surplusSavingsReturn: 3,
    inflationRate: 2,
    sensitivityRetirement1Person: "p1",
    sensitivityRetirement1Years: -2,
    sensitivityRetirement2Person: "p1",
    sensitivityRetirement2Years: 2,
    sensitivityLife1Person: "p1",
    sensitivityLife1Years: 5,
    sensitivityLife2Person: "p1",
    sensitivityLife2Years: -5,
    sensitivityInvestment1: -1,
    sensitivityInvestment2: 1,
    sensitivityInflation1: 1,
    sensitivityInflation2: -1,
    sensitivityAfterTaxIncome1: -10000,
    sensitivityAfterTaxIncome2: 10000,
    sensitivityEconomicImpact1: -20,
    sensitivityEconomicImpact2: -10,
    economicEvent1Person: "none", economicEvent1StartAge: 65, economicEvent1StartAgeMonth: 0, economicEvent1DurationMonths: 12, economicEvent1ReturnRate: -10, economicEvent1InflationRate: 4, economicEvent1Description: "",
    economicEvent2Person: "none", economicEvent2StartAge: 65, economicEvent2StartAgeMonth: 0, economicEvent2DurationMonths: 12, economicEvent2ReturnRate: 8, economicEvent2InflationRate: 2, economicEvent2Description: "",
    economicEvent3Person: "none", economicEvent3StartAge: 65, economicEvent3StartAgeMonth: 0, economicEvent3DurationMonths: 12, economicEvent3ReturnRate: 5, economicEvent3InflationRate: 2, economicEvent3Description: "",
    economicEvent4Person: "none", economicEvent4StartAge: 65, economicEvent4StartAgeMonth: 0, economicEvent4DurationMonths: 12, economicEvent4ReturnRate: 5, economicEvent4InflationRate: 2, economicEvent4Description: "",
    economicEvent5Person: "none", economicEvent5StartAge: 65, economicEvent5StartAgeMonth: 0, economicEvent5DurationMonths: 12, economicEvent5ReturnRate: 5, economicEvent5InflationRate: 2, economicEvent5Description: "",

    adjustment1Description: "",
    adjustment2Description: "",
    adjustment3Description: "",
    adjustment4Description: "",
    adjustment5Description: "",
    adjustment6Description: "",
    adjustment7Description: "",
    adjustment1TaxTreatment: "afterTax",
    adjustment2TaxTreatment: "afterTax",
    adjustment3TaxTreatment: "afterTax",
    adjustment4TaxTreatment: "afterTax",
    adjustment5TaxTreatment: "afterTax",
    adjustment6TaxTreatment: "afterTax",
    adjustment7TaxTreatment: "afterTax",

    adjustment1Person: "none",
    adjustment1Age: 65,
    adjustment1AgeMonth: 0,
    adjustment1Direction: "increase",
    adjustment1Amount: 0,
    adjustment1Frequency: "monthly",
    adjustment2Person: "none",
    adjustment2Age: 65,
    adjustment2AgeMonth: 0,
    adjustment2Direction: "increase",
    adjustment2Amount: 0,
    adjustment2Frequency: "monthly",
    adjustment3Person: "none",
    adjustment3Age: 65,
    adjustment3AgeMonth: 0,
    adjustment3Direction: "increase",
    adjustment3Amount: 0,
    adjustment3Frequency: "monthly",
    adjustment4Person: "none",
    adjustment4Age: 65,
    adjustment4AgeMonth: 0,
    adjustment4Direction: "increase",
    adjustment4Amount: 0,
    adjustment4Frequency: "monthly",
    adjustment5Person: "none",
    adjustment5Age: 65,
    adjustment5AgeMonth: 0,
    adjustment5Direction: "increase",
    adjustment5Amount: 0,
    adjustment5Frequency: "monthly",
    adjustment6Person: "none",
    adjustment6Age: 65,
    adjustment6AgeMonth: 0,
    adjustment6Direction: "increase",
    adjustment6Amount: 0,
    adjustment6Frequency: "monthly",
    adjustment7Person: "none",
    adjustment7Age: 65,
    adjustment7AgeMonth: 0,
    adjustment7Direction: "increase",
    adjustment7Amount: 0,
    adjustment7Frequency: "monthly",
    homeCurrentValue: 0,
    homeGrowthRate: 3,
    sellHomeOption: "no",
    homeSaleType: "fullSale",
    newHomePrice: 0,
    homeSalePerson: "p1",
    homeSaleAge: 75,
    homeSaleAgeMonth: 0,
    lumpSum1Description: "",
    lumpSum1Type: "remove",
    lumpSum1Person: "none",
    lumpSum1Age: 65,
    lumpSum1AgeMonth: 0,
    lumpSum1Account: "rrsp",
    lumpSum1Amount: 0,
    lumpSum2Description: "",
    lumpSum2Type: "remove",
    lumpSum2Person: "none",
    lumpSum2Age: 65,
    lumpSum2AgeMonth: 0,
    lumpSum2Account: "rrsp",
    lumpSum2Amount: 0,
    lumpSum3Description: "",
    lumpSum3Type: "remove",
    lumpSum3Person: "none",
    lumpSum3Age: 65,
    lumpSum3AgeMonth: 0,
    lumpSum3Account: "rrsp",
    lumpSum3Amount: 0,
    lumpSum4Description: "",
    lumpSum4Type: "remove",
    lumpSum4Person: "none",
    lumpSum4Age: 65,
    lumpSum4AgeMonth: 0,
    lumpSum4Account: "rrsp",
    lumpSum4Amount: 0,
    lumpSum5Description: "",
    lumpSum5Type: "remove",
    lumpSum5Person: "none",
    lumpSum5Age: 65,
    lumpSum5AgeMonth: 0,
    lumpSum5Account: "rrsp",
    lumpSum5Amount: 0,
    lumpSum6Description: "",
    lumpSum6Type: "remove",
    lumpSum6Person: "none",
    lumpSum6Age: 65,
    lumpSum6AgeMonth: 0,
    lumpSum6Account: "rrsp",
    lumpSum6Amount: 0,
    lumpSum7Description: "",
    lumpSum7Type: "remove",
    lumpSum7Person: "none",
    lumpSum7Age: 65,
    lumpSum7AgeMonth: 0,
    lumpSum7Account: "rrsp",
    lumpSum7Amount: 0,
  };

  function isCoupleModeForDisplay() {
    return document.getElementById("householdMode").value === "couple";
  }


  function formatMoney(value) {
    return "$" + Number(value).toLocaleString("en-CA", { maximumFractionDigits: 0 });
  }

  function clampNumber(num, min = -100000000, max = 100000000) {
    if (!Number.isFinite(num)) return 0;
    return Math.min(max, Math.max(min, num));
  }

  function value(id) {
    const element = document.getElementById(id);
    if (!element) return 0;
    return clampNumber(Number(element.value));
  }

  function selected(id) {
    const element = document.getElementById(id);
    if (!element) return "";
    return String(element.value || "");
  }

  function sanitizeText(text, maxLength = 160) {
    return String(text || "")
      .replace(/[<>`]/g, "")
      .replace(/javascript:/gi, "")
      .slice(0, maxLength)
      .trim();
  }

  function escapeHtml(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function populateCurrency(id, start, end, step) {
    const select = document.getElementById(id);
    select.innerHTML = "";
    for (let amount = start; amount <= end; amount += step) {
      const option = document.createElement("option");
      option.value = amount;
      option.textContent = formatMoney(amount);
      select.appendChild(option);
    }
  }

  function populatePercent(id, start, end, step, selectedValue) {
    const select = document.getElementById(id);
    select.innerHTML = "";
    for (let amount = start; amount <= end + 0.001; amount += step) {
      const rounded = Math.round(amount * 10) / 10;
      const option = document.createElement("option");
      option.value = rounded;
      option.textContent = rounded.toFixed(step < 1 ? 1 : 0) + "%";
      if (rounded === selectedValue) option.selected = true;
      select.appendChild(option);
    }
  }

  function populateAge(id, start, end, selectedValue) {
    const select = document.getElementById(id);
    select.innerHTML = "";
    for (let age = start; age <= end; age++) {
      const option = document.createElement("option");
      option.value = age;
      option.textContent = age;
      if (age === selectedValue) option.selected = true;
      select.appendChild(option);
    }
  }


  function populateMonth(id, selectedValue = 0) {
    const select = document.getElementById(id);
    if (!select) return;
    select.innerHTML = "";
    for (let month = 0; month <= 11; month++) {
      const option = document.createElement("option");
      option.value = month;
      option.textContent = month + (month === 1 ? " month" : " months");
      if (month === selectedValue) option.selected = true;
      select.appendChild(option);
    }
  }

  function ageInTotalMonths(yearId, monthId) {
    const years = value(yearId);
    const monthElement = document.getElementById(monthId);
    const months = monthElement ? Number(monthElement.value) : 0;
    return (years * 12) + months;
  }

  function ageInYears(yearId, monthId) {
    return ageInTotalMonths(yearId, monthId) / 12;
  }

  function monthsToAgeYears(totalMonths) {
    return totalMonths / 12;
  }

  function formatAgeYearsMonths(age) {
    if (!Number.isFinite(age)) return "";
    let years = Math.floor(age);
    let months = Math.round((age - years) * 12);
    if (months >= 12) {
      years += 1;
      months = 0;
    }
    return months === 0 ? String(years) : years + "y " + months + "m";
  }



  function updateDesiredIncomeOptions() {
    const frequency = selected("desiredIncomeFrequency");
    const desiredIncomeSelect = document.getElementById("desiredIncome");
    const currentValue = desiredIncomeSelect ? Number(desiredIncomeSelect.value) : defaults.desiredIncome;

    if (frequency === "monthly") {
      populateCurrency("desiredIncome", 0, 20000, 50);
    } else {
      populateCurrency("desiredIncome", 0, 250000, 500);
    }

    if (desiredIncomeSelect) {
      const optionExists = Array.from(desiredIncomeSelect.options).some(option => Number(option.value) === currentValue);
      desiredIncomeSelect.value = optionExists ? currentValue : defaults.desiredIncome;
    }
  }



  function toggleHomeSaleFields() {
    const sellHome = selected("sellHomeOption") === "yes";
    const saleType = selected("homeSaleType");
    const saleTypeField = document.getElementById("homeSaleTypeField");
    const newHomePriceField = document.getElementById("newHomePriceField");

    if (saleTypeField) saleTypeField.classList.toggle("hidden", !sellHome);
    if (newHomePriceField) newHomePriceField.classList.toggle("hidden", !sellHome || saleType !== "downsize");
  }

  function setDefaults() {
    Object.entries(defaults).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.value = val;
    });
    updateDesiredIncomeOptions();
    togglePerson2();
    toggleHomeSaleFields();
  }


  // Tax tables and retirement calculation formulas run only on the private Render server.

  // progressiveTax runs only on the private Render server.


  

  // estimateCPPContribution runs only on the private Render server.



  // estimateEIPremium runs only on the private Render server.



  // calculateIncomeTax runs only on the private Render server.



  // averageTaxRate runs only on the private Render server.




  // netAfterTaxIncome runs only on the private Render server.




  // grossUpAfterTaxIncome runs only on the private Render server.


  function percent(value) {
    return (value * 100).toFixed(1) + "%";
  }



  const STORAGE_KEY = "canadianRetirementPlannerInputsV1";


  function updateAdjustmentToggleStates() {
    const mappings = [
      { control: "useIncomeAdjustments", section: "incomeAdjustmentsSection" },
      { control: "useLumpSums", section: "lumpSumSection" },
      { control: "useEconomicEvents", section: "economicEventsSection" }
    ];

    mappings.forEach(({ control, section }) => {
      const select = document.getElementById(control);
      const target = document.getElementById(section);
      if (!select || !target) return;
      const ignored = select.value === "ignore";
      target.classList.toggle("adjustment-section-ignored", ignored);
      target.setAttribute("data-adjustment-state", ignored ? "Ignored" : "Used");
    });
  }

  function collectPlannerInputs() {
    const data = {
      version: 1,
      savedAt: new Date().toISOString(),
      values: {}
    };

    document.querySelectorAll("select, input[type='text']").forEach(element => {
      if (element.id) {
        data.values[element.id] = element.type === "text" ? sanitizeText(element.value) : element.value;
      }
    });

    return data;
  }

  function applyPlannerInputs(data, showAlert = true) {
    if (!data || !data.values) {
      if (showAlert) alert("This file does not look like a valid planner scenario.");
      return false;
    }

    Object.entries(data.values).forEach(([id, val]) => {
      const element = document.getElementById(id);
      if (element) {
        element.value = element.type === "text" ? sanitizeText(val) : String(val);
      }
    });

    togglePerson2();
    updateAdjustmentToggleStates();
    updateActiveInputNotices();
    calculate();

    if (showAlert) {
      alert("Planner inputs loaded.");
    }

    return true;
  }

  function saveInputs() {
    const data = collectPlannerInputs();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    alert("Planner inputs saved in this browser.");
  }

  function loadInputs() {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      alert("No saved planner inputs were found in this browser.");
      return;
    }

    try {
      applyPlannerInputs(JSON.parse(saved), true);
    } catch (error) {
      alert("Saved inputs could not be loaded.");
    }
  }

  function clearSavedInputs() {
    localStorage.removeItem(STORAGE_KEY);
    alert("Saved planner inputs cleared from this browser.");
  }

  function exportInputs() {
    const data = collectPlannerInputs();
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const date = new Date().toISOString().slice(0, 10);

    link.href = url;
   const scenarioName = document.getElementById("scenarioName")?.value || "";
const safeScenarioName = scenarioName
  .trim()
  .replace(/[^a-z0-9-_ ]/gi, "")
  .replace(/\s+/g, "-")
  .toLowerCase();

link.download = safeScenarioName
  ? safeScenarioName + "-" + date + ".json"
  : "retirement-planner-scenario-" + date + ".json";
    document.body.appendChild(link);
    link.click();
    link.remove();

    // Safari/iPhone may still be consuming the Blob URL after click.
    // Delay revocation so the JSON continues to download into the browser's Files/Downloads location.
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }


  function csvEscape(value) {
    if (value === null || value === undefined) return "";
    const text = String(value);
    return /[",\n\r]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
  }

  function downloadCsv(filename, rows) {
    const csv = rows.map(row => row.map(csvEscape).join(",")).join("\r\n");
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  function exportBaseFileName(suffix) {
    const date = new Date().toISOString().slice(0, 10);
    const scenarioName = document.getElementById("scenarioName")?.value || "";
    const safeScenarioName = scenarioName.trim().replace(/[^a-z0-9-_ ]/gi, "").replace(/\s+/g, "-").toLowerCase();
    return (safeScenarioName || "retirement-planner-scenario") + "-" + date + "-" + suffix + ".csv";
  }

  function exportProjectionCsv() {
    const rows = lastProjectionRows || [];
    if (!rows.length) {
      alert("No projection results are available yet.");
      return;
    }

    const out = [[
      "Period","Ages","Alive","Period months","Target income","Baseline target","Target before-tax equivalent","Target after-tax","Total income before-tax","Total income after-tax","Surplus / shortfall before-tax",
      "Requirement change","Adjustment description","Life insurance payout","Lump sum net change","Lump sum purpose","Lump sum shortfall",
      "CPP","OAS","DB pension","Other income","Employment income","RRIF minimum withdrawal","Additional RRSP/RRIF withdrawal",
      "TFSA withdrawal","Non-registered withdrawal","Surplus savings withdrawal","Opening combined RRSP/RRIF","Ending combined RRSP/RRIF",
      "Ending TFSA","Ending non-registered","Surplus saved","Surplus / GIC balance","P1 regular taxable income","P1 regular income tax","P1 CPP contribution","P1 EI premium","P1 effective deduction rate",
      "P1 opening RRSP/RRIF","P1 ending RRSP/RRIF","P1 ending TFSA","P1 ending non-reg","P2 regular taxable income","P2 regular income tax","P2 CPP contribution","P2 EI premium","P2 effective deduction rate",
      "P2 opening RRSP/RRIF","P2 ending RRSP/RRIF","P2 ending TFSA","P2 ending non-reg", "Gross lump sum withdrawals", "Lump sum tax", "Net lump sum proceeds", "P1 taxable lump sum", "P1 lump sum tax", "P1 total taxable income", "P1 total income tax", "P2 taxable lump sum", "P2 lump sum tax", "P2 total taxable income", "P2 total income tax"
    ]];

    rows.forEach(row => {
      const totalIncome =
        (row.rrspWithdrawal || 0) + (row.rrifMinimumWithdrawal || 0) + (row.tfsaWithdrawal || 0) +
        (row.nonRegisteredWithdrawal || 0) + (row.surplusSavingsWithdrawal || 0) + (row.cpp || 0) +
        (row.oas || 0) + (row.dbPension || 0) + (row.other || 0) + (row.employment || 0);
      out.push([
        row.periodLabel || row.year || "", row.ageLabel || "", row.aliveLabel || "", row.periodMonths || "",
        row.targetAnnual || 0, row.baselineTargetAnnual || 0, row.targetBeforeTaxAnnual || row.targetAnnual || 0,
        row.targetAfterTaxAnnual || 0, totalIncome, rowAfterTaxTotalIncomeAnnual(row),
        totalIncome - (row.targetBeforeTaxAnnual || row.targetAnnual || 0),
        row.customRequirementAdjustment || 0, row.activeAdjustmentDescriptions || "", row.lifeInsurancePayout || 0, row.lumpSumNetChange || 0,
        row.lumpSumDescription || "", row.lumpSumShortfall || 0, row.cpp || 0, row.oas || 0, row.dbPension || 0,
        row.other || 0, row.employment || 0, row.rrifMinimumWithdrawal || 0,
        (row.p1AdditionalRRSPWithdrawal || 0) + (row.p2AdditionalRRSPWithdrawal || 0), row.tfsaWithdrawal || 0,
        row.nonRegisteredWithdrawal || 0, row.surplusSavingsWithdrawal || 0, row.openingRRSP || 0,
        row.endingRRSP || row.remainingRRSP || 0, row.remainingTFSA || 0, row.remainingNonRegistered || 0,
        row.surplusSavingsReinvested || 0, row.surplusSavingsBalance || 0, row.p1TaxableIncome || 0,
        row.p1IncomeTax || 0, row.p1CPPContribution || 0, row.p1EIPremium || 0, row.p1EffectiveDeductionRate || row.p1AverageTaxRate || 0,
        row.openingP1RRSP || 0, row.endingP1RRSP || 0, row.endingP1TFSA || 0,
        row.endingP1NonRegistered || 0, row.p2TaxableIncome || 0, row.p2IncomeTax || 0, row.p2CPPContribution || 0, row.p2EIPremium || 0,
        row.p2EffectiveDeductionRate || row.p2AverageTaxRate || 0, row.openingP2RRSP || 0, row.endingP2RRSP || 0, row.endingP2TFSA || 0, row.endingP2NonRegistered || 0, row.lumpSumRemoval || 0, row.lumpSumTax || 0, row.lumpSumNetProceeds || 0, row.p1TaxableLumpSum || 0, row.p1LumpSumTax || 0, row.p1TotalTaxableIncome ?? row.p1TaxableIncome ?? 0, row.p1TotalIncomeTax ?? row.p1IncomeTax ?? 0, row.p2TaxableLumpSum || 0, row.p2LumpSumTax || 0, row.p2TotalTaxableIncome ?? row.p2TaxableIncome ?? 0, row.p2TotalIncomeTax ?? row.p2IncomeTax ?? 0
      ]);
    });

    downloadCsv(exportBaseFileName("projection"), out);
  }

  function exportSummaryCsv() {
    const out = [["Section","Item","Value","Details"]];
    const summaryFields = [
      ["Scenario","Desired annual income pre-tax","scenarioDesiredPreTax"],
      ["Scenario","Actual monthly income after-tax","scenarioActualAfterTax"],
      ["Scenario","Pre-retirement return","scenarioPreReturn"],
      ["Scenario","Post-retirement return","scenarioPostReturn"],
      ["Scenario","Inflation rate","scenarioInflation"],
      ["Scenario","Home growth rate","scenarioHomeGrowth"],
      ["Scenario","Person 1 retirement age","scenarioP1RetAge"],
      ["Scenario","Person 1 age at death","scenarioP1DeathAge"],
      ["Scenario","Person 2 retirement age","scenarioP2RetAge"],
      ["Scenario","Person 2 age at death","scenarioP2DeathAge"],
      ["Summary","P1 investments at retirement","metricRRSP"],
      ["Summary","P2 investments at retirement","metricTFSA"],
      ["Summary","Target income","metricTarget"],
      ["Summary","Final savings","metricRemaining"],
      ["Summary","Funding ratio","metricGoalPercent"],
      ["Summary","Home value","metricHomeValue"]
    ];
    summaryFields.forEach(([section, item, id]) => {
      out.push([section, item, document.getElementById(id)?.textContent?.trim() || "", ""]);
    });

    out.push([]);
    out.push(["Sensitivity","Scenario","Funding ratio","Final savings / depletion"]);
    if (lastSensitivityResults.length) {
      lastSensitivityResults.forEach(item => {
        out.push([
          "Sensitivity",
          item.name || "",
          item.error ? "N/A" : Number(item.fundingRatio || 0).toFixed(2) + "%",
          item.error ? (item.error || "Error") : ((item.finalSavings || 0) + " | Depleted age: " + (item.fundsDepletedAge || "—") + " | " + (item.description || ""))
        ]);
      });
    } else {
      out.push(["Sensitivity","Not run","","Run sensitivity analysis first to export its results."]);
    }

    downloadCsv(exportBaseFileName("summary"), out);
  }

  function importInputsFromFile(file) {
    if (!file) return;

    const reader = new FileReader();

    reader.onload = event => {
      try {
        const data = JSON.parse(event.target.result);
        applyPlannerInputs(data, true);
      } catch (error) {
        alert("The selected file could not be imported. Please choose a valid JSON scenario file.");
      }
    };

    reader.readAsText(file);
  }



  function populateSignedPercent(id, min, max, step, selectedValue) {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = "";
    for (let amount = min; amount <= max + 0.0001; amount += step) {
      const rounded = Math.round(amount * 10) / 10;
      const option = document.createElement("option");
      option.value = rounded;
      option.textContent = rounded.toFixed(1) + "%";
      if (Math.abs(rounded - Number(selectedValue)) < 0.001) option.selected = true;
      el.appendChild(option);
    }
  }

  function populateDurationMonths(id, selectedValue) {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = "";
    const choices = [1, 3, 6, 12, 18, 24, 36, 48, 60, 84, 120];
    choices.forEach(months => {
      const option = document.createElement("option");
      option.value = months;
      option.textContent = months < 12 ? months + (months === 1 ? " month" : " months") : (months / 12) + ((months / 12) === 1 ? " year" : " years");
      if (months === Number(selectedValue)) option.selected = true;
      el.appendChild(option);
    });
  }



  function getActiveEconomicEvents() {
    const events = [];
    for (let i = 1; i <= 5; i++) {
      const person = selected("economicEvent" + i + "Person");
      const duration = value("economicEvent" + i + "DurationMonths");
      if (person === "none" || duration <= 0) continue;

      const description = document.getElementById("economicEvent" + i + "Description")?.value.trim();
      const startAge = value("economicEvent" + i + "StartAge");
      const startMonth = value("economicEvent" + i + "StartAgeMonth");
      const marketReturn = value("economicEvent" + i + "ReturnRate");
      const inflation = value("economicEvent" + i + "InflationRate");

      events.push(
        (description || "Economic event " + i) +
        ": age " + startAge + "y " + startMonth + "m, " +
        duration + " months, return " + marketReturn.toFixed(1) + "%, inflation " + inflation.toFixed(1) + "%"
      );
    }
    return events;
  }

  function getActiveIncomeAdjustments() {
    const adjustments = [];
    for (let i = 1; i <= 7; i++) {
      const person = selected("adjustment" + i + "Person");
      const amount = value("adjustment" + i + "Amount");
      if (person === "none" || amount <= 0) continue;

      const description = document.getElementById("adjustment" + i + "Description")?.value.trim();
      const direction = selected("adjustment" + i + "Direction") === "decrease" ? "Decrease" : "Increase";
      const frequency = selected("adjustment" + i + "Frequency") === "monthly" ? "monthly" : "annual";
      const age = value("adjustment" + i + "Age");
      const month = value("adjustment" + i + "AgeMonth");

      adjustments.push(
        (description || "Income adjustment " + i) +
        ": " + direction.toLowerCase() + " " + formatMoney(amount) +
        " " + frequency + " at age " + age + "y " + month + "m"
      );
    }
    return adjustments;
  }

  function getActiveLumpSums() {
    const lumpSums = [];
    for (let i = 1; i <= 7; i++) {
      const person = selected("lumpSum" + i + "Person");
      const amount = value("lumpSum" + i + "Amount");
      if (person === "none" || amount <= 0) continue;

      const description = document.getElementById("lumpSum" + i + "Description")?.value.trim();
      const type = selected("lumpSum" + i + "Type") === "add" ? "Addition" : "Removal";
      const age = value("lumpSum" + i + "Age");
      const month = value("lumpSum" + i + "AgeMonth");

      lumpSums.push(
        (description || type + " " + i) +
        ": " + type.toLowerCase() + " " + formatMoney(amount) +
        " at age " + age + "y " + month + "m"
      );
    }
    return lumpSums;
  }

  function updateActiveInputNotices() {
    const incomeAdjustments = getActiveIncomeAdjustments();
    const events = getActiveEconomicEvents();
    const lumpSums = getActiveLumpSums();

    const incomeBadge = document.getElementById("incomeAdjustmentCountBadge");
    const incomeCount = document.getElementById("incomeAdjustmentCount");
    const eventBadge = document.getElementById("economicEventCountBadge");
    const eventCount = document.getElementById("economicEventCount");
    const lumpBadge = document.getElementById("lumpSumCountBadge");
    const lumpCount = document.getElementById("lumpSumCount");
    const surplusBadge = document.getElementById("surplusHandlingBadge");
    const surplusLabel = document.getElementById("surplusHandlingLabel");

    const incomeAdjustmentsIgnored = selected("useIncomeAdjustments") === "ignore";
    const eventsIgnored = selected("useEconomicEvents") === "ignore";
    const lumpSumsIgnored = selected("useLumpSums") === "ignore";

    if (incomeCount) incomeCount.textContent = incomeAdjustmentsIgnored ? "Ignore" : String(incomeAdjustments.length);
    if (eventCount) eventCount.textContent = eventsIgnored ? "Ignore" : String(events.length);
    if (lumpCount) lumpCount.textContent = lumpSumsIgnored ? "Ignore" : String(lumpSums.length);

    if (incomeBadge) {
      incomeBadge.classList.toggle("is-empty", incomeAdjustments.length === 0 || incomeAdjustmentsIgnored);
      incomeBadge.title = incomeAdjustmentsIgnored
        ? "Income adjustments are currently ignored. Click to review the Income Requirement Adjustments section."
        : (incomeAdjustments.length ? incomeAdjustments.join("\n") : "No income adjustments selected. Click to review the Income Requirement Adjustments section.");
    }

    if (eventBadge) {
      eventBadge.classList.toggle("is-empty", events.length === 0 || eventsIgnored);
      eventBadge.title = eventsIgnored ? "Economic events are currently ignored. Click to review the Economic Events section." : (events.length ? events.join("\n") : "No economic events selected. Click to review the Economic Events section.");
    }

    if (lumpBadge) {
      lumpBadge.classList.toggle("is-empty", lumpSums.length === 0 || lumpSumsIgnored);
      lumpBadge.title = lumpSumsIgnored ? "Lump sums are currently ignored. Click to review the Lump Sum section." : (lumpSums.length ? lumpSums.join("\n") : "No lump sums entered. Click to review the Lump Sum section.");
    }

    const surplusInvested = selected("surplusHandling") === "save";
    if (surplusLabel) surplusLabel.textContent = surplusInvested ? "Surplus Invested" : "Surplus Spent";
    if (surplusBadge) {
      surplusBadge.classList.toggle("invested", surplusInvested);
      surplusBadge.classList.toggle("spent", !surplusInvested);
      surplusBadge.title = surplusInvested
        ? "After-tax retirement income surplus is saved in the surplus savings / GIC account. Click to review Rates and Assumptions."
        : "Retirement income surplus is treated as spent and leaves the investment model. Click to review Rates and Assumptions.";
    }
  }

  function openInputSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (!section) return;
    section.open = true;
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  }


  function populateSignedYears(id, start, end, selectedValue) {
    const element = document.getElementById(id);
    if (!element) return;
    element.innerHTML = "";
    for (let amount = start; amount <= end; amount++) {
      const option = document.createElement("option");
      option.value = amount;
      option.textContent = (amount > 0 ? "+" : "") + amount + (Math.abs(amount) === 1 ? " year" : " years");
      element.appendChild(option);
    }
    element.value = selectedValue;
  }



  function populateEconomicImpactSensitivity(id, selectedValue) {
    const element = document.getElementById(id);
    if (!element) return;
    const impacts = [-30, -25, -20, -15, -10, -5];
    element.innerHTML = "";
    impacts.forEach(impact => {
      const option = document.createElement("option");
      option.value = impact;
      option.textContent = impact + "%";
      element.appendChild(option);
    });
    element.value = selectedValue;
  }

  function populateSignedSensitivityCurrency(id, start, end, step, selectedValue) {
    const element = document.getElementById(id);
    if (!element) return;
    element.innerHTML = "";
    for (let amount = start; amount <= end; amount += step) {
      const option = document.createElement("option");
      option.value = amount;
      const sign = amount > 0 ? "+" : amount < 0 ? "-" : "";
      option.textContent = sign + "$" + Math.abs(amount).toLocaleString("en-CA", { maximumFractionDigits: 0 });
      element.appendChild(option);
    }
    element.value = selectedValue;
  }

  function populateSignedSensitivityPercent(id, start, end, step, selectedValue) {
    const element = document.getElementById(id);
    if (!element) return;
    element.innerHTML = "";
    for (let amount = start; amount <= end + 0.0001; amount += step) {
      const rounded = Math.round(amount * 100) / 100;
      const option = document.createElement("option");
      option.value = rounded;
      option.textContent = (rounded > 0 ? "+" : "") + rounded.toFixed(2) + "%";
      element.appendChild(option);
    }
    element.value = selectedValue;
  }

  function sensitivityScenarioPayload() {
    return {
      retirementChanges: [
        {
          person: selected("sensitivityRetirement1Person"),
          years: value("sensitivityRetirement1Years")
        },
        {
          person: selected("sensitivityRetirement2Person"),
          years: value("sensitivityRetirement2Years")
        }
      ],
      lifeExpectancyChanges: [
        {
          person: selected("sensitivityLife1Person"),
          years: value("sensitivityLife1Years")
        },
        {
          person: selected("sensitivityLife2Person"),
          years: value("sensitivityLife2Years")
        }
      ],
      investmentChanges: [
        value("sensitivityInvestment1"),
        value("sensitivityInvestment2")
      ],
      inflationChanges: [
        value("sensitivityInflation1"),
        value("sensitivityInflation2")
      ],
      afterTaxIncomeChanges: [
        value("sensitivityAfterTaxIncome1"),
        value("sensitivityAfterTaxIncome2")
      ],
      economicImpactChanges: [
        value("sensitivityEconomicImpact1"),
        value("sensitivityEconomicImpact2")
      ]
    };
  }

  async function runSensitivityAnalysis() {
    const status = document.getElementById("sensitivityStatus");
    const body = document.getElementById("sensitivityResultsBody");
    if (!body) return;

    if (status) {
      status.className = "sensitivity-status";
      status.textContent = "Running independent scenarios securely...";
    }

    try {
      const response = await fetch(API_BASE_URL + "/api/sensitivity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          baseInputs: collectPlannerInputs().values,
          scenarios: sensitivityScenarioPayload()
        })
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.error || "Sensitivity analysis could not be completed.");
      }

      lastSensitivityResults = result.results || [];
      body.innerHTML = "";
      lastSensitivityResults.forEach(item => {
        const row = document.createElement("tr");
        const fundingRatio = Number(item.fundingRatio || 0);
        const fundingText = item.error ? "N/A" : fundingRatio.toFixed(0) + "%";
        const savingsText = item.error ? "N/A" : formatMoney(item.finalSavings || 0);
        const fundsDepletedText = item.error ? "—" : (item.fundsDepletedAge || "—");
        row.innerHTML =
          "<td>" + escapeHtml(item.name || "") + "</td>" +
          "<td>" + escapeHtml(item.description || "") + (item.error ? "<br><small>" + escapeHtml(item.error) + "</small>" : "") + "</td>" +
          "<td>" + fundingText + "</td>" +
          "<td>" + savingsText + "</td>" +
          "<td>" + escapeHtml(fundsDepletedText) + "</td>";
        body.appendChild(row);
      });

      if (status) status.textContent = "Sensitivity analysis complete. Each row is compared independently with the base case.";
      document.getElementById("sensitivityOutputPanel")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (error) {
      if (status) {
        status.className = "sensitivity-status error";
        status.textContent = error.message || "Sensitivity analysis failed.";
      }
    }
  }

  function initialize() {
    ["p1CurrentAge", "p2CurrentAge"].forEach(id => populateAge(id, 18, 75, defaults[id]));
    ["p1RetirementAge", "p2RetirementAge"].forEach(id => populateAge(id, 50, 75, defaults[id]));
    ["p1LifeExpectancy", "p2LifeExpectancy"].forEach(id => populateAge(id, 68, 105, defaults[id]));
    ["p1CPPStartAge", "p2CPPStartAge"].forEach(id => populateAge(id, 60, 70, defaults[id]));
    ["p1OASStartAge", "p2OASStartAge"].forEach(id => populateAge(id, 65, 70, defaults[id]));

    [
      "p1CurrentAgeMonth", "p1RetirementAgeMonth", "p1RRIFConversionAgeMonth",
      "p1CPPStartAgeMonth", "p1OASStartAgeMonth", "p1OtherStartAgeMonth", "p1OtherEndAgeMonth",
      "p2CurrentAgeMonth", "p2RetirementAgeMonth", "p2RRIFConversionAgeMonth",
      "p2CPPStartAgeMonth", "p2OASStartAgeMonth", "p2OtherStartAgeMonth", "p2OtherEndAgeMonth"
    ].forEach(id => populateMonth(id, defaults[id] || 0));

    ["p1OtherStartAge", "p2OtherStartAge"].forEach(id => populateAge(id, 50, 105, defaults[id]));
    ["p1OtherEndAge", "p2OtherEndAge"].forEach(id => populateAge(id, 50, 105, defaults[id]));

    ["p1RRSPSavings", "p2RRSPSavings"].forEach(id => populateCurrency(id, 0, 2500000, 10000));
    ["p1TFSASavings", "p2TFSASavings"].forEach(id => populateCurrency(id, 0, 1500000, 1000));
    ["p1NonRegisteredBalance", "p2NonRegisteredBalance"].forEach(id => populateCurrency(id, 0, 1500000, 1000));
    ["p1RRIFConversionAge", "p2RRIFConversionAge"].forEach(id => populateAge(id, 55, 71, defaults[id]));
    ["p1RRSPContribution", "p2RRSPContribution", "p1TFSAContribution", "p2TFSAContribution"].forEach(id => {
      populateCurrency(id, 0, 1500, 10);
    });

    updateDesiredIncomeOptions();

    ["p1CPPIncome", "p2CPPIncome"].forEach(id => populateCurrency(id, 0, 25000, 500));
    ["p1OASIncome", "p2OASIncome"].forEach(id => populateCurrency(id, 0, 15000, 250));
    ["p1DBPension", "p2DBPension"].forEach(id => populateCurrency(id, 0, 150000, 1000));
    ["p1OtherIncome", "p2OtherIncome"].forEach(id => populateCurrency(id, 0, 150000, 1000));
    ["p1EmploymentIncome", "p2EmploymentIncome"].forEach(id => populateCurrency(id, 0, 250000, 5000));
    ["p1LifeInsuranceAmount", "p2LifeInsuranceAmount"].forEach(id => populateCurrency(id, 0, 5000000, 10000));
    ["p1LifeInsuranceStartAge", "p2LifeInsuranceStartAge", "p1LifeInsuranceEndAge", "p2LifeInsuranceEndAge"].forEach(id => populateAge(id, 18, 105, defaults[id]));
    populateCurrency("homeCurrentValue", 0, 3000000, 10000);
    populateCurrency("newHomePrice", 0, 3000000, 10000);
    populatePercent("homeGrowthRate", 0, 10, 0.5, defaults.homeGrowthRate);
    populateAge("homeSaleAge", 50, 105, defaults.homeSaleAge);
    populateMonth("homeSaleAgeMonth", defaults.homeSaleAgeMonth || 0);


    for (let i = 1; i <= 7; i++) {
      populateAge("adjustment" + i + "Age", 18, 105, defaults["adjustment" + i + "Age"]);
      populateMonth("adjustment" + i + "AgeMonth", defaults["adjustment" + i + "AgeMonth"] || 0);
      populateCurrency("adjustment" + i + "Amount", 0, 20000, 250);
    }
    for (let i = 1; i <= 7; i++) {
      populateAge("lumpSum" + i + "Age", 18, 105, defaults["lumpSum" + i + "Age"]);
      populateMonth("lumpSum" + i + "AgeMonth", defaults["lumpSum" + i + "AgeMonth"] || 0);
      populateCurrency("lumpSum" + i + "Amount", 0, 500000, 5000);
    }

    for (let i = 1; i <= 5; i++) {
      populateAge("economicEvent" + i + "StartAge", 18, 105, defaults["economicEvent" + i + "StartAge"]);
      populateMonth("economicEvent" + i + "StartAgeMonth", defaults["economicEvent" + i + "StartAgeMonth"] || 0);
      populateDurationMonths("economicEvent" + i + "DurationMonths", defaults["economicEvent" + i + "DurationMonths"] || 12);
      populateSignedPercent("economicEvent" + i + "ReturnRate", -30, 30, 0.5, defaults["economicEvent" + i + "ReturnRate"]);
      populatePercent("economicEvent" + i + "InflationRate", 0, 15, 0.5, defaults["economicEvent" + i + "InflationRate"]);
    }

    populatePercent("returnRate", 0, 10, 0.1, defaults.returnRate);
    populatePercent("postRetirementReturnRate", 0, 10, 0.1, defaults.postRetirementReturnRate);
    populatePercent("investmentManagementFee", 0.25, 2, 0.25, defaults.investmentManagementFee);
    populatePercent("surplusSavingsReturn", 0, 5, 0.25, defaults.surplusSavingsReturn);
    populatePercent("inflationRate", 0, 6, 0.1, defaults.inflationRate);
    populateSignedYears("sensitivityRetirement1Years", -10, 10, defaults.sensitivityRetirement1Years);
    populateSignedYears("sensitivityRetirement2Years", -10, 10, defaults.sensitivityRetirement2Years);
    populateSignedYears("sensitivityLife1Years", -15, 15, defaults.sensitivityLife1Years);
    populateSignedYears("sensitivityLife2Years", -15, 15, defaults.sensitivityLife2Years);
    populateSignedSensitivityPercent("sensitivityInvestment1", -5, 5, 0.25, defaults.sensitivityInvestment1);
    populateSignedSensitivityPercent("sensitivityInvestment2", -5, 5, 0.25, defaults.sensitivityInvestment2);
    populateSignedSensitivityPercent("sensitivityInflation1", -3, 5, 0.25, defaults.sensitivityInflation1);
    populateSignedSensitivityPercent("sensitivityInflation2", -3, 5, 0.25, defaults.sensitivityInflation2);
    populateSignedSensitivityCurrency("sensitivityAfterTaxIncome1", -30000, 30000, 2000, defaults.sensitivityAfterTaxIncome1);
    populateSignedSensitivityCurrency("sensitivityAfterTaxIncome2", -30000, 30000, 2000, defaults.sensitivityAfterTaxIncome2);
    populateEconomicImpactSensitivity("sensitivityEconomicImpact1", defaults.sensitivityEconomicImpact1);
    populateEconomicImpactSensitivity("sensitivityEconomicImpact2", defaults.sensitivityEconomicImpact2);

    setDefaults();

    const autosavedScenario = localStorage.getItem(STORAGE_KEY);
    if (autosavedScenario) {
      try {
        applyPlannerInputs(JSON.parse(autosavedScenario), false);
      } catch (error) {
        localStorage.removeItem(STORAGE_KEY);
      }
    }

    document.getElementById("calculateBtn").addEventListener("click", calculate);
    document.getElementById("runSensitivityBtn")?.addEventListener("click", runSensitivityAnalysis);
    document.getElementById("runFundingRatioSolverBtn")?.addEventListener("click", runFundingRatioSolver);
    document.getElementById("applyFundingRatioSolverBtn")?.addEventListener("click", applyFundingRatioSolverResult);

    document.getElementById("resetBtn").addEventListener("click", () => {
      setDefaults();
      calculate();
    });

    document.getElementById("saveInputsBtn").addEventListener("click", saveInputs);
    document.getElementById("loadInputsBtn").addEventListener("click", loadInputs);
    document.getElementById("clearSavedInputsBtn").addEventListener("click", clearSavedInputs);
    document.getElementById("exportInputsBtn").addEventListener("click", exportInputs);
    document.getElementById("exportProjectionCsvBtn")?.addEventListener("click", exportProjectionCsv);
    document.getElementById("exportSummaryCsvBtn")?.addEventListener("click", exportSummaryCsv);

    document.getElementById("economicEventCountBadge")?.addEventListener("click", () => {
      openInputSection("economicEventsSection");
    });

    document.getElementById("lumpSumCountBadge")?.addEventListener("click", () => {
      openInputSection("lumpSumSection");
    });

    document.getElementById("surplusHandlingBadge")?.addEventListener("click", () => {
      openInputSection("ratesAssumptionsSection");
    });

    document.getElementById("importInputsBtn").addEventListener("click", () => {
      document.getElementById("importFileInput").click();
    });

    document.getElementById("importFileInput").addEventListener("change", event => {
      importInputsFromFile(event.target.files[0]);
      event.target.value = "";
    });

    document.querySelectorAll("select").forEach(el => {
      el.addEventListener("change", () => {
        if (el.id === "householdMode") togglePerson2();
        if (el.id === "desiredIncomeFrequency") updateDesiredIncomeOptions();
        if (el.id === "sellHomeOption" || el.id === "homeSaleType") toggleHomeSaleFields();
        updateAdjustmentToggleStates();
        updateActiveInputNotices();
        calculate();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(collectPlannerInputs()));
      });
    });


    // V3.6.1 regression guard: ensure Lump Sum 5 always triggers recalculation.
    ["lumpSum5Type", "lumpSum5Person", "lumpSum5Age", "lumpSum5AgeMonth", "lumpSum5Account", "lumpSum5Amount"].forEach(id => {
      const control = document.getElementById(id);
      if (control && !control.dataset.lumpSum5Bound) {
        control.dataset.lumpSum5Bound = "1";
        control.addEventListener("change", () => {
          updateActiveInputNotices();
          calculate();
          localStorage.setItem(STORAGE_KEY, JSON.stringify(collectPlannerInputs()));
        });
      }
    });

    document.querySelectorAll("input[type='text']").forEach(el => {
      el.addEventListener("input", () => {
        updateActiveInputNotices();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(collectPlannerInputs()));
      });
    });

    updateAdjustmentToggleStates();
    updateActiveInputNotices();
    calculate();
  }

  function togglePerson2() {
    const isCouple = selected("householdMode") === "couple";
    document.getElementById("person2Block").classList.toggle("hidden", !isCouple);
  }



  // cppAdjustmentFactor runs only on the private Render server.



  // oasAdjustmentFactor runs only on the private Render server.



  // oasAge75Factor runs only on the private Render server.



  // adjustedCPPAnnual runs only on the private Render server.



  // adjustedOASAnnual runs only on the private Render server.





  // rrifMinimumFactor runs only on the private Render server.




  // readPerson runs only on the private Render server.



  // projectToRetirement runs only on the private Render server.





  // annualToMonthlyRate runs only on the private Render server.




  // readIncomeRequirementAdjustments runs only on the private Render server.



  // annualIncomeRequirementAdjustment runs only on the private Render server.






  // ageFallsWithinProjectionYear runs only on the private Render server.





  // lumpSumMonthInProjectionYear runs only on the private Render server.



  // monthIndexWithinProjectionYear runs only on the private Render server.



  // addToAccount runs only on the private Render server.



  // applyScheduledLumpSums runs only on the private Render server.




  // readLumpSumRemovals runs only on the private Render server.



  // resetLumpSumAvailableBalances runs only on the private Render server.



  // getAccountBalanceForRemoval runs only on the private Render server.



  // removeFromAccount runs only on the private Render server.





  // annualContributionAmount runs only on the private Render server.



  // advancePreRetirementOneYear runs only on the private Render server.



  // growRetirementAccountsMonthly runs only on the private Render server.




  // projectReplacementHomeValue runs only on the private Render server.



  // applyHomeSaleIfScheduled runs only on the private Render server.




  function showValidationError(message) {
    const status = document.getElementById("statusBadge");
    if (status) {
      status.className = "status warn";
      status.textContent = message;
    }
    alert(message);
  }





  function clearLumpSumValidationMessages() {
    for (let i = 1; i <= 7; i++) {
      const existing = document.getElementById("lumpSum" + i + "ValidationError");
      if (existing) existing.remove();
    }
  }

  function updateLumpSumAvailableBalances(result) {
    const balances = result && result.lumpSumAvailableBalances ? result.lumpSumAvailableBalances : {};
    for (let i = 1; i <= 7; i++) {
      const id = "lumpSum" + i + "AvailableBalance";
      const element = document.getElementById(id);
      if (element) element.textContent = formatMoney(Number(balances[id] || 0));
    }
  }

  function showLumpSumValidationMessages(errors) {
    clearLumpSumValidationMessages();
    (errors || []).forEach(error => {
      const balance = document.getElementById("lumpSum" + error.id + "AvailableBalance");
      if (!balance || !balance.parentElement) return;

      const message = document.createElement("div");
      message.id = "lumpSum" + error.id + "ValidationError";
      message.className = "lump-sum-validation-error";
      message.textContent = error.message;
      balance.parentElement.appendChild(message);
    });
  }

  let calculationRequestSequence = 0;
  let activeCalculationController = null;

  let lastFundingRatioSolverResult = null;
  let fundingRatioSolverController = null;

  function setSolverText(id, text) {
    const element = document.getElementById(id);
    if (element) element.textContent = text;
  }

  function clearFundingRatioSolverResult(message) {
    lastFundingRatioSolverResult = null;
    setSolverText("solverAnnualBeforeTax", "--");
    setSolverText("solverMonthlyBeforeTax", "--");
    setSolverText("solverAnnualAfterTax", "--");
    setSolverText("solverMonthlyAfterTax", "--");
    const status = document.getElementById("fundingRatioSolverStatus");
    if (status) status.textContent = message || "Run the solver to calculate supported income.";
    const applyButton = document.getElementById("applyFundingRatioSolverBtn");
    if (applyButton) applyButton.disabled = true;
  }

  async function runFundingRatioSolver() {
    const targetRatio = Number(selected("solverTargetFundingRatio"));
    const status = document.getElementById("fundingRatioSolverStatus");
    const runButton = document.getElementById("runFundingRatioSolverBtn");
    const applyButton = document.getElementById("applyFundingRatioSolverBtn");

    if (!Number.isFinite(targetRatio) || targetRatio <= 0) {
      if (status) status.textContent = "Choose a valid desired funding ratio.";
      return;
    }

    if (fundingRatioSolverController) fundingRatioSolverController.abort();
    fundingRatioSolverController = new AbortController();

    if (runButton) runButton.disabled = true;
    if (applyButton) applyButton.disabled = true;
    if (status) status.textContent = "Solving with the full monthly projection...";

    try {
      const response = await fetch(API_BASE_URL + "/api/solve-funding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetFundingRatio: targetRatio,
          baseInputs: collectPlannerInputs().values
        }),
        signal: fundingRatioSolverController.signal
      });

      let result = {};
      try {
        result = await response.json();
      } catch (error) {
        result = {};
      }

      if (!response.ok) {
        throw new Error(result.error || "The funding-ratio solver could not complete the calculation.");
      }

      lastFundingRatioSolverResult = result;
      setSolverText("solverAnnualBeforeTax", formatMoney(result.annualBeforeTax));
      setSolverText("solverMonthlyBeforeTax", formatMoney(result.monthlyBeforeTax));
      setSolverText("solverAnnualAfterTax", formatMoney(result.annualAfterTax));
      setSolverText("solverMonthlyAfterTax", formatMoney(result.monthlyAfterTax));

      if (status) {
        status.textContent =
          "Target " + targetRatio.toFixed(0) + "% · achieved " + Number(result.achievedFundingRatio || 0).toFixed(1) +
          "% · solved using the current V3.7 scenario assumptions.";
      }
      if (applyButton) applyButton.disabled = false;
    } catch (error) {
      if (error && error.name === "AbortError") return;
      clearFundingRatioSolverResult(error.message || "Funding-ratio solver failed.");
    } finally {
      if (runButton) runButton.disabled = false;
    }
  }

  function applyFundingRatioSolverResult() {
    if (!lastFundingRatioSolverResult) return;

    const frequency = selected("desiredIncomeFrequency");
    const amount = frequency === "monthly"
      ? Number(lastFundingRatioSolverResult.monthlyBeforeTax || 0)
      : Number(lastFundingRatioSolverResult.annualBeforeTax || 0);

    const incomeView = document.getElementById("incomeView");
    const desiredIncome = document.getElementById("desiredIncome");
    if (!desiredIncome || !Number.isFinite(amount) || amount <= 0) return;

    if (incomeView) incomeView.value = "beforeTax";

    const roundedAmount = frequency === "monthly"
      ? Math.round(amount / 50) * 50
      : Math.round(amount / 500) * 500;

    const existing = Array.from(desiredIncome.options).find(option => Number(option.value) === roundedAmount);
    if (!existing) {
      const option = document.createElement("option");
      option.value = String(roundedAmount);
      option.textContent = formatMoney(roundedAmount);
      desiredIncome.appendChild(option);
    }
    desiredIncome.value = String(roundedAmount);
    calculate();

    const status = document.getElementById("fundingRatioSolverStatus");
    if (status) status.textContent = "Applied " + formatMoney(roundedAmount) + " as the before-tax desired " + frequency + " income.";
  }

  async function calculate() {
    const requestSequence = ++calculationRequestSequence;

    if (activeCalculationController) {
      activeCalculationController.abort();
    }
    activeCalculationController = new AbortController();

    const status = document.getElementById("statusBadge");
    if (status) {
      status.className = "status good";
      status.textContent = "Calculating securely...";
    }

    try {
      const response = await fetch(API_BASE_URL + "/api/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(collectPlannerInputs().values),
        signal: activeCalculationController.signal
      });

      let result = {};
      try {
        result = await response.json();
      } catch (jsonError) {
        result = {};
      }

      if (!response.ok) {
        throw new Error(result.error || "The private calculation server could not complete the projection.");
      }

      // Ignore an older response if the user changed another input while it was calculating.
      if (requestSequence !== calculationRequestSequence) return;

      const lumpSumsIgnored = selected("useLumpSums") === "ignore";

      if (lumpSumsIgnored) {
        // Keep the last projected available balances visible while the category is ignored.
        // Ignoring lump sums must also suppress removal validation warnings.
        clearLumpSumValidationMessages();
      } else {
        updateLumpSumAvailableBalances(result);
        showLumpSumValidationMessages(result.lumpSumValidationErrors);

        if (result.lumpSumValidationErrors && result.lumpSumValidationErrors.length) {
          if (status) {
            status.className = "status warn";
            status.textContent = result.lumpSumValidationErrors[0].message;
          }
          return;
        }
      }

      const rows = result.rows || [];
      lastProjectionRows = rows;
      updateSummary(rows);
      drawIncomeChart(rows);
      drawBalanceChart(rows);
      updateTable(rows);

    } catch (error) {
      if (error && error.name === "AbortError") return;
      if (requestSequence !== calculationRequestSequence) return;

      if (status) {
        status.className = "status warn";
        status.textContent = error.message || "Calculation failed.";
      } else {
        alert(error.message || "Calculation failed.");
      }
    }
  }



  function getDisplayDivisor() {
    return selected("chartFrequency") === "monthly" ? 12 : 1;
  }

  function getDisplayLabel() {
    return selected("chartFrequency") === "monthly" ? "Monthly" : "Annual";
  }


  function personInvestmentAtRetirement(rows, personKey) {
    const exactKey = personKey === "p1" ? "p1InvestmentAtRetirement" : "p2InvestmentAtRetirement";
    const exactRow = (rows || []).find(item => item[exactKey] !== null && item[exactKey] !== undefined && Number.isFinite(Number(item[exactKey])));
    if (exactRow) return Number(exactRow[exactKey]) || 0;

    const retirementAgeMonths = personKey === "p1"
      ? ageInTotalMonths("p1RetirementAge", "p1RetirementAgeMonth")
      : ageInTotalMonths("p2RetirementAge", "p2RetirementAgeMonth");

    const row = rows.find(item => {
      const ageMonths = personKey === "p1" ? item.p1AgeMonths : item.p2AgeMonths;
      return ageMonths >= retirementAgeMonths;
    });

    if (!row) return 0;
    if (personKey === "p1") {
      return (row.endingP1RRSP || 0) + (row.endingP1TFSA || 0) + (row.endingP1NonRegistered || 0);
    }
    return (row.endingP2RRSP || 0) + (row.endingP2TFSA || 0) + (row.endingP2NonRegistered || 0);
  }


  function rowDisplayTotalIncome(row, divisor) {
    return (
      chartValue(row, "rrspWithdrawal", divisor) +
      chartValue(row, "rrifMinimumWithdrawal", divisor) +
      chartValue(row, "tfsaWithdrawal", divisor) +
      chartValue(row, "nonRegisteredWithdrawal", divisor) +
      chartValue(row, "surplusSavingsWithdrawal", divisor) +
      chartValue(row, "cpp", divisor) +
      chartValue(row, "oas", divisor) +
      chartValue(row, "dbPension", divisor) +
      chartValue(row, "other", divisor) +
      chartValue(row, "employment", divisor)
    );
  }


  function rowAfterTaxTotalIncomeAnnual(row) {
    if (Number.isFinite(Number(row.afterTaxTotalIncome))) {
      return Math.max(0, Number(row.afterTaxTotalIncome));
    }
    const p1Rate = row.p1EffectiveDeductionRate || row.p1AverageTaxRate || 0;
    const p2Rate = row.p2EffectiveDeductionRate || row.p2AverageTaxRate || 0;
    const p1Deductions = (row.p1TaxableIncome || 0) * p1Rate;
    const p2Deductions = (row.p2TaxableIncome || 0) * p2Rate;
    return Math.max(0, (row.p1TotalIncome || 0) + (row.p2TotalIncome || 0) + (row.surplusSavingsWithdrawal || 0) - p1Deductions - p2Deductions);
  }

  function updateScenarioSummary(firstRetirementRow) {
    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    const firstRetirementPeriodMonths = firstRetirementRow
      ? Math.max(1, Number(firstRetirementRow.periodMonths || 12))
      : 12;

    const desiredPreTax = firstRetirementRow
      ? (firstRetirementRow.targetBeforeTaxAnnual || firstRetirementRow.targetAnnual || 0) * (12 / firstRetirementPeriodMonths)
      : 0;

    const actualAfterTaxMonthly = firstRetirementRow
      ? rowAfterTaxTotalIncomeAnnual(firstRetirementRow) / firstRetirementPeriodMonths
      : 0;

    setText("scenarioDesiredPreTax", formatMoney(desiredPreTax));
    setText("scenarioActualAfterTax", formatMoney(actualAfterTaxMonthly));
    setText("scenarioPreReturn", value("returnRate").toFixed(1) + "%");
    setText("scenarioPostReturn", value("postRetirementReturnRate").toFixed(1) + "%");
    setText("scenarioInflation", value("inflationRate").toFixed(1) + "%");
    setText("scenarioHomeGrowth", value("homeGrowthRate").toFixed(1) + "%");
    setText("scenarioP1RetAge", formatAgeYearsMonths(ageInYears("p1RetirementAge", "p1RetirementAgeMonth")));
    setText("scenarioP1DeathAge", Math.round(value("p1LifeExpectancy")) + "y");

    if (selected("householdMode") === "couple") {
      setText("scenarioP2RetAge", formatAgeYearsMonths(ageInYears("p2RetirementAge", "p2RetirementAgeMonth")));
      setText("scenarioP2DeathAge", Math.round(value("p2LifeExpectancy")) + "y");
    } else {
      setText("scenarioP2RetAge", "N/A");
      setText("scenarioP2DeathAge", "N/A");
    }
  }


  function formatShortfallAgeFromRow(row) {
    if (!row) return "";
    if (row.aliveLabel === "Person 1") return "Person 1 age " + formatAgeYearsMonths(row.p1AgeValue || 0);
    if (row.aliveLabel === "Person 2") return "Person 2 age " + formatAgeYearsMonths(row.p2AgeValue || 0);
    if (row.aliveLabel === "Both") {
      return "P1 age " + formatAgeYearsMonths(row.p1AgeValue || 0) +
        " / P2 age " + formatAgeYearsMonths(row.p2AgeValue || 0);
    }
    return row.ageLabel ? "Age " + row.ageLabel : "";
  }

  function firstFundsDepletedAge(rows) {
    const retirementRows = (rows || []).filter(row => row.isRetirementProjectionYear);

    const depletedRow = retirementRows.find(row => {
      const totalFunds =
        Number(row.remainingRRSP || 0) +
        Number(row.remainingTFSA || 0) +
        Number(row.remainingNonRegistered || 0) +
        Number(row.surplusSavingsBalance || 0);

      return totalFunds <= 0.01;
    });

    return formatShortfallAgeFromRow(depletedRow);
  }

  function updateSummary(rows, p1, p2, realReturn, postRetirementRealReturn, monthlyPostRetirementRealReturn) {
    updateActiveInputNotices();
    const first = rows.find(row => row.isRetirementProjectionYear) || rows[0];
    const last = rows[rows.length - 1];
    const divisor = getDisplayDivisor();

    updateScenarioSummary(first);

    const status = document.getElementById("statusBadge");

    document.getElementById("metricRRSP").textContent = formatMoney(personInvestmentAtRetirement(rows, "p1"));
    document.getElementById("metricTFSA").textContent = selected("householdMode") === "couple"
      ? formatMoney(personInvestmentAtRetirement(rows, "p2"))
      : "N/A";
    const firstTargetPeriodMonths = Math.max(1, Number(first.periodMonths || 12));
    const metricTargetValue = (first.targetDisplayAnnual || first.targetAnnual || 0) * (12 / firstTargetPeriodMonths);

    document.getElementById("metricTarget").textContent = formatMoney(metricTargetValue / divisor);

    const p1MetricCard = document.getElementById("metricRRSP")?.closest(".metric");
    if (p1MetricCard) {
      p1MetricCard.title = "Total projected Person 1 investments in the year Person 1 retires: RRSP/RRIF, TFSA, and non-registered.";
    }

    const p2MetricCard = document.getElementById("metricTFSA")?.closest(".metric");
    if (p2MetricCard) {
      p2MetricCard.title = "Total projected Person 2 investments in the year Person 2 retires: RRSP/RRIF, TFSA, and non-registered.";
    }
    document.getElementById("metricRemaining").textContent = formatMoney((last.remainingRRSP || 0) + (last.remainingTFSA || 0) + (last.remainingNonRegistered || 0) + (last.surplusSavingsBalance || 0));

    const homeMetric = document.getElementById("metricHomeValue");
    const homeCard = document.getElementById("metricHomeCard");
    const finalHomeValue = last.homeValue || 0;
    if (homeMetric) homeMetric.textContent = formatMoney(finalHomeValue);
    if (homeCard) {
      homeCard.title = (last.homeSold ? "Home sale or downsizing occurred during the projection. Any investable proceeds were added to non-registered investments. " : "Projected market value of the home at the final projection age. ") + "Total home sale or downsizing proceeds added: " + formatMoney(rows.reduce((sum, row) => sum + (row.homeSaleProceeds || 0), 0)) + ".";
    }

    const goalCard = document.getElementById("metricGoalCard");
    const goalValue = document.getElementById("metricGoalPercent");
    const goalNote = document.getElementById("metricGoalNote");

    if (goalCard && goalValue) {
      const retirementRows = rows.filter(row => row.isRetirementProjectionYear);

      // V3.7.8: Funding ratio uses the projection rows as the single source of truth.
      // This is intentionally the same income that is exported to the Projection CSV.
      // The user's desired-income mode determines the economic basis; the chart tax-view
      // toggle is presentation-only and cannot change funding, withdrawals, or balances.
      const fundingUsesAfterTax = selected("incomeView") === "afterTax";

      function fundingRequiredIncome(row) {
        return fundingUsesAfterTax
          ? Number(row.targetAfterTaxAnnual || 0)
          : Number(row.targetBeforeTaxAnnual || row.targetAnnual || 0);
      }

      // V3.8.7: use raw model income for funding, never the chart display
      // formatter. The display tax toggle must not alter funding.
      function fundingGrossIncomeAnnual(row) {
        return ["rrspWithdrawal", "rrifMinimumWithdrawal", "tfsaWithdrawal",
          "nonRegisteredWithdrawal", "surplusSavingsWithdrawal", "cpp", "oas",
          "dbPension", "other", "employment"].reduce((sum, key) =>
          sum + (Number(row[key]) || 0), 0);
      }

      function fundingAvailableIncome(row) {
        return fundingUsesAfterTax
          ? rowAfterTaxTotalIncomeAnnual(row)
          : fundingGrossIncomeAnnual(row);
      }

      const lifetimeRequiredIncome = retirementRows.reduce((sum, row) => {
        return sum + fundingRequiredIncome(row);
      }, 0);

      const endingSavings =
        (last.remainingRRSP || 0) +
        (last.remainingTFSA || 0) +
        (last.remainingNonRegistered || 0) +
        (last.surplusSavingsBalance || 0);

      const lifetimeCoveredIncome = retirementRows.reduce((sum, row) => {
        const availableIncome = fundingAvailableIncome(row);
        const requiredIncome = fundingRequiredIncome(row);
        return sum + Math.min(availableIncome, requiredIncome);
      }, 0);

      const lifetimeShortfall = retirementRows.reduce((sum, row) => {
        const availableIncome = fundingAvailableIncome(row);
        const requiredIncome = fundingRequiredIncome(row);
        return sum + Math.max(0, requiredIncome - availableIncome);
      }, 0);

      const fundingRatioPercent = lifetimeRequiredIncome > 0
        ? ((lifetimeCoveredIncome + endingSavings) / lifetimeRequiredIncome) * 100
        : 0;

      goalValue.textContent = fundingRatioPercent.toFixed(0) + "%";

      const goalShortfallAge = document.getElementById("metricGoalShortfallAge");
      const fundsDepletedAgeText = firstFundsDepletedAge(rows);
      if (goalShortfallAge) {
        goalShortfallAge.textContent = fundsDepletedAgeText ? "Funds depleted: " + fundsDepletedAgeText : "";
        goalShortfallAge.classList.toggle("hidden", !fundsDepletedAgeText);
      }

      if (status) {
        if (fundingRatioPercent >= 110) {
          status.className = "status good";
          status.textContent = "Funding ratio is acceptable";
        } else if (fundingRatioPercent >= 100) {
          status.className = "status warn";
          status.textContent = "Caution - Funding ratio low";
        } else {
          status.className = "status danger";
          status.textContent = "Insufficient funding";
        }
      }

      const basisLabel = fundingUsesAfterTax ? "after-tax" : "before-tax";
      const noteText =
        "Funding Ratio: " + fundingRatioPercent.toFixed(2) + "%" +
        ". Basis: " + basisLabel +
        ". Covered Income: " + formatMoney(lifetimeCoveredIncome) +
        ". Income Required: " + formatMoney(lifetimeRequiredIncome) +
        ". Lifetime Shortfall: " + formatMoney(lifetimeShortfall) +
        ". Ending Savings: " + formatMoney(endingSavings) +
        (fundsDepletedAgeText ? ". Funds depleted at: " + fundsDepletedAgeText : ". Funds are not depleted during the projection") +
        ". Formula: (covered income + ending savings) divided by required income. Chart tax view does not affect this result.";

      goalCard.title = noteText;
      if (goalNote) goalNote.textContent = noteText;
    }

    const metricRemainingCard = document.getElementById("metricRemainingCard");
    if (metricRemainingCard) {
      metricRemainingCard.title =
        "Final projected total at the last projection age. Includes ending RRSP/RRIF, TFSA, non-registered balances, and any surplus savings/GIC balance.";
    }

    const viewText = selected("incomeView") === "afterTax" ? "after-tax target converted using the actual P1/P2 taxable-income mix" : "before-tax target with an after-tax equivalent derived from the actual P1/P2 income mix";
    const targetNoteText =
      "Household target for all people in the scenario, annualized from the first retirement period; " +
      getDisplayLabel().toLowerCase() + ", " + viewText +
      ". Real return before retirement: " + (realReturn * 100).toFixed(2) +
      "%. Post-retirement investment return used: " + (postRetirementRealReturn * 100).toFixed(2) +
      "%, compounded monthly at " + (monthlyPostRetirementRealReturn * 100).toFixed(3) +
      "%. Inflation adjustment to returns is applied only in constant dollar view.";

    document.getElementById("metricTargetNote").textContent = targetNoteText;
    const metricTargetCard = document.getElementById("metricTargetCard");
    if (metricTargetCard) {
      metricTargetCard.title = targetNoteText;
    }
  }


  function chartValue(row, key, divisor) {
    if (selected("chartTaxView") !== "afterTax") {
      return (row[key] || 0) / divisor;
    }

    // V3.7.6: tax-free withdrawals must stay dollar-for-dollar in after-tax view.
    // Check these before the person-share logic so TFSA/non-registered amounts are
    // not accidentally reduced by the person's effective tax/deduction rate.
    if (key === "tfsaWithdrawal" || key === "nonRegisteredWithdrawal" || key === "surplusSavingsWithdrawal") {
      return (row[key] || 0) / divisor;
    }

    const p1TaxRate = row.p1EffectiveDeductionRate || row.p1AverageTaxRate || 0;
    const p2TaxRate = row.p2EffectiveDeductionRate || row.p2AverageTaxRate || 0;
    const p1Share = row["p1_" + key] || 0;
    const p2Share = row["p2_" + key] || 0;

    if (p1Share || p2Share) {
      return ((p1Share * (1 - p1TaxRate)) + (p2Share * (1 - p2TaxRate))) / divisor;
    }

    return (row[key] || 0) / divisor;
  }

  function chartTargetValue(row, divisor) {
    if (selected("chartTaxView") === "afterTax") {
      return (row.targetAfterTaxAnnual || 0) / divisor;
    }

    return (row.targetBeforeTaxAnnual || row.targetAnnual || 0) / divisor;
  }



  function chartRowsFromRetirement(rows) {
    return rows.filter(row => row.isRetirementProjectionYear);
  }



  function chartBaselineTargetValue(row, divisor) {
    if (selected("chartTaxView") === "afterTax") {
      return (row.baselineTargetAfterTaxAnnual || 0) / divisor;
    }

    return (row.baselineTargetBeforeTaxAnnual || row.baselineTargetAnnual || 0) / divisor;
  }


  function drawIncomeChart(rows) {
    rows = chartRowsFromRetirement(rows);
    const ctx = document.getElementById("incomeChart");
    const divisor = getDisplayDivisor();
    const period = getDisplayLabel();
    const dollarView = selected("dollarView") === "inflationAdjusted"
      ? "Inflation adjusted"
      : "Constant dollar";
    const taxView = selected("chartTaxView") === "afterTax" ? "After tax" : "Before tax";

    if (incomeChart) incomeChart.destroy();

    if (!rows.length) return;

    const incomeChartMax = Math.max(
      1,
      ...rows.map(row => {
        const stackedIncome =
          chartValue(row, "rrspWithdrawal", divisor) +
          chartValue(row, "rrifMinimumWithdrawal", divisor) +
          chartValue(row, "tfsaWithdrawal", divisor) +
          chartValue(row, "nonRegisteredWithdrawal", divisor) +
          chartValue(row, "surplusSavingsWithdrawal", divisor) +
          chartValue(row, "cpp", divisor) +
          chartValue(row, "oas", divisor) +
          chartValue(row, "dbPension", divisor) +
          chartValue(row, "other", divisor) +
          chartValue(row, "employment", divisor);

        return Math.max(
          stackedIncome,
          chartBaselineTargetValue(row, divisor),
          chartTargetValue(row, divisor)
        );
      })
    ) * 1.08;

    incomeChart = new Chart(ctx, {
      data: {
        labels: rows.map(row => (row.periodLabel || ("Year " + row.year)) + " (" + row.ageLabel + ")"),
        datasets: [
          {
            type: "bar",
            label: "Additional RRSP/RRIF withdrawals",
            data: rows.map(row => chartValue(row, "rrspWithdrawal", divisor)),
            backgroundColor: "#2563eb",
            stack: "income"
          },
          {
            type: "bar",
            label: "RRIF minimum withdrawals",
            data: rows.map(row => chartValue(row, "rrifMinimumWithdrawal", divisor)),
            backgroundColor: "#93c5fd",
            stack: "income"
          },
          {
            type: "bar",
            label: "TFSA withdrawals",
            data: rows.map(row => chartValue(row, "tfsaWithdrawal", divisor)),
            backgroundColor: "#7c3aed",
            stack: "income"
          },
          {
            type: "bar",
            label: "Non-registered withdrawals",
            data: rows.map(row => chartValue(row, "nonRegisteredWithdrawal", divisor)),
            backgroundColor: "#0891b2",
            stack: "income"
          },
          {
            type: "bar",
            label: "Surplus savings / GIC withdrawals",
            data: rows.map(row => chartValue(row, "surplusSavingsWithdrawal", divisor)),
            backgroundColor: "#a16207",
            stack: "income"
          },
          {
            type: "bar",
            label: "CPP",
            data: rows.map(row => chartValue(row, "cpp", divisor)),
            backgroundColor: "#dc2626",
            stack: "income"
          },
          {
            type: "bar",
            label: "OAS",
            data: rows.map(row => chartValue(row, "oas", divisor)),
            backgroundColor: "#facc15",
            stack: "income"
          },
          {
            type: "bar",
            label: "Defined benefit pension",
            data: rows.map(row => chartValue(row, "dbPension", divisor)),
            backgroundColor: "#0f766e",
            stack: "income"
          },
          {
            type: "bar",
            label: "Other income",
            data: rows.map(row => chartValue(row, "other", divisor)),
            backgroundColor: "#64748b",
            stack: "income"
          },
          {
            type: "bar",
            label: "Employment income",
            data: rows.map(row => chartValue(row, "employment", divisor)),
            backgroundColor: "#14b8a6",
            stack: "income"
          },
          {
            type: "line",
            label: "Baseline income before adjustments",
            data: rows.map(row => chartBaselineTargetValue(row, divisor)),
            yAxisID: "targetY",
            borderColor: "#111827",
            backgroundColor: "#111827",
            borderWidth: 2,
            borderDash: [6, 5],
            pointRadius: 1,
            pointHoverRadius: 5,
            fill: false,
            tension: 0.25
          },
          {
            type: "line",
            label: "Desired household income after adjustments",
            data: rows.map(row => chartTargetValue(row, divisor)),
            yAxisID: "targetY",
            borderColor: "#dc2626",
            backgroundColor: "#dc2626",
            borderWidth: 3,
            pointRadius: 2,
            pointHoverRadius: 6,
            fill: false,
            tension: 0.25
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          title: { display: true, text: period + " Retirement Income by Age - " + dollarView + " - " + taxView },
          tooltip: {
            callbacks: {
              beforeBody: tooltipItems => {
                if (!tooltipItems.length) return "";

                const index = tooltipItems[0].dataIndex;
                const row = rows[index];

                const totalIncome = selected("chartTaxView") === "afterTax"
                  ? rowAfterTaxTotalIncomeAnnual(row) / divisor
                  : rowDisplayTotalIncome(row, divisor);

                const targetIncome = chartTargetValue(row, divisor);
                const variance = totalIncome - targetIncome;
                const varianceLabel = variance >= 0 ? "Surplus" : "Shortfall";

                const p1Taxable = row.p1TaxableIncome || 0;
                const p2Taxable = row.p2TaxableIncome || 0;
                const estimatedTax =
                  (p1Taxable * (row.p1AverageTaxRate || 0)) +
                  (p2Taxable * (row.p2AverageTaxRate || 0));
                const estimatedTaxForDisplay = estimatedTax / divisor;

                const lines = [
                  "Total income: " + formatMoney(totalIncome),
                  (selected("incomeView") === "afterTax" && selected("chartTaxView") === "beforeTax" ? "Gross equivalent (tax-sensitive): " : "Target income: ") + formatMoney(targetIncome),
                  varianceLabel + ": " + formatMoney(Math.abs(variance))
                ];

                if (selected("chartTaxView") === "beforeTax") {
                  if (selected("incomeView") === "afterTax") {
                    lines.push("Actual spending target (after tax): " + formatMoney((row.targetAfterTaxAnnual || 0) / divisor));
                    lines.push("Gross equivalent varies with taxable income and withdrawal sources.");
                  }
                  lines.push("Estimated taxes: " + formatMoney(estimatedTaxForDisplay));
                  lines.push("Estimated after-tax income: " + formatMoney(Math.max(0, totalIncome - estimatedTaxForDisplay)));
                } else {
                  const beforeTaxEquivalent = (row.targetBeforeTaxAnnual || row.targetAnnual || 0) / divisor;
                  lines.push("Before-tax target equivalent: " + formatMoney(beforeTaxEquivalent));
                }

                lines.push("────────────");

                return lines;
              },
              label: context => context.dataset.label + ": " + formatMoney(context.parsed.y)
            }
          },
          legend: { position: "bottom" }
        },
        scales: {
          x: {
            stacked: true,
            title: { display: true, text: "Projection year (Person 1 age / Person 2 age)" },
            ticks: { font: { size: 9 }, maxRotation: 45, minRotation: 45 }
          },
          y: {
            stacked: true,
            beginAtZero: true,
            max: incomeChartMax,
            title: { display: true, text: period + " income (" + taxView.toLowerCase() + ")" },
            ticks: { callback: value => formatMoney(value) }
          },
          targetY: {
            stacked: false,
            display: false,
            beginAtZero: true,
            min: 0,
            max: incomeChartMax,
            grid: { drawOnChartArea: false }
          }
        }
      }
    });
  }

  function drawBalanceChart(rows) {
    rows = chartRowsFromRetirement(rows);
    const ctx = document.getElementById("balanceChart");
    if (balanceChart) balanceChart.destroy();

    if (!rows.length) return;

    balanceChart = new Chart(ctx, {
      type: "line",
      data: {
        labels: rows.map(row => (row.periodLabel || ("Year " + row.year)) + " (" + row.ageLabel + ")"),
        datasets: [
          {
            label: "Person 1 RRSP/RRIF balance",
            data: rows.map(row => row.endingP1RRSP || 0),
            borderColor: "#2563eb",
            backgroundColor: "#2563eb",
            borderWidth: 3,
            pointRadius: 1,
            pointHoverRadius: 5,
            fill: false,
            tension: 0.25
          },
          {
            label: "Person 2 RRSP/RRIF balance",
            data: rows.map(row => row.endingP2RRSP || 0),
            borderColor: "#60a5fa",
            backgroundColor: "#60a5fa",
            borderWidth: 3,
            pointRadius: 1,
            pointHoverRadius: 5,
            fill: false,
            tension: 0.25
          },
          {
            label: "Combined RRSP/RRIF balance",
            data: rows.map(row => row.endingRRSP || row.remainingRRSP || 0),
            borderColor: "#1e3a8a",
            backgroundColor: "#1e3a8a",
            borderWidth: 2,
            pointRadius: 1,
            pointHoverRadius: 5,
            borderDash: [6, 4],
            fill: false,
            tension: 0.25
          },
          {
            label: "Household TFSA balance",
            data: rows.map(row => row.remainingTFSA),
            borderColor: "#7c3aed",
            backgroundColor: "#7c3aed",
            borderWidth: 3,
            pointRadius: 1,
            pointHoverRadius: 5,
            fill: false,
            tension: 0.25
          },
          {
            label: "Household non-registered balance",
            data: rows.map(row => row.remainingNonRegistered),
            borderColor: "#0891b2",
            backgroundColor: "#0891b2",
            borderWidth: 3,
            pointRadius: 1,
            pointHoverRadius: 5,
            fill: false,
            tension: 0.25
          },
          {
            label: "Surplus savings / GIC balance",
            data: rows.map(row => row.surplusSavingsBalance || 0),
            borderColor: "#a16207",
            backgroundColor: "#a16207",
            borderWidth: 3,
            pointRadius: 1,
            pointHoverRadius: 5,
            fill: false,
            tension: 0.25
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          tooltip: {
            callbacks: {
              label: context => context.dataset.label + ": " + formatMoney(context.parsed.y)
            }
          },
          legend: { position: "bottom" }
        },
        scales: {
          y: {
            title: { display: true, text: "Remaining household balance" },
            ticks: { callback: value => formatMoney(value) }
          }
        }
      }
    });
  }

  function updateTable(rows) {
    const divisor = getDisplayDivisor();
    const householdBody = document.getElementById("householdProjectionTable");
    const p1Body = document.getElementById("person1ProjectionTable");
    const p2Body = document.getElementById("person2ProjectionTable");
    const p2Block = document.getElementById("person2ProjectionBlock");

    if (p2Block) {
      p2Block.classList.toggle("hidden", !isCoupleModeForDisplay());
    }

    householdBody.innerHTML = "";
    p1Body.innerHTML = "";
    if (p2Body) p2Body.innerHTML = "";

    rows.forEach(row => {
      const ages = String(row.ageLabel || "").split(" / ");
      const p1Age = ages[0] || "";
      const p2Age = ages[1] || "";

      const totalIncome =
        (row.rrspWithdrawal || 0) +
        (row.rrifMinimumWithdrawal || 0) +
        (row.tfsaWithdrawal || 0) +
        (row.nonRegisteredWithdrawal || 0) +
        (row.surplusSavingsWithdrawal || 0) +
        (row.cpp || 0) +
        (row.oas || 0) +
        (row.dbPension || 0) +
        (row.other || 0) +
        (row.employment || 0);

      const tableAfterTax = selected("chartTaxView") === "afterTax";
      const tableTarget = tableAfterTax ? (row.targetAfterTaxAnnual || 0) : (row.targetBeforeTaxAnnual || row.targetAnnual || 0);
      const tableBaselineTarget = tableAfterTax ? (row.baselineTargetAfterTaxAnnual || 0) : (row.baselineTargetBeforeTaxAnnual || row.baselineTargetAnnual || 0);
      const tableTotalIncome = tableAfterTax ? rowAfterTaxTotalIncomeAnnual(row) : totalIncome;
      const surplusShortfall = tableTotalIncome - tableTarget;

      const householdRow = document.createElement("tr");
      householdRow.innerHTML = `
        <td>${escapeHtml(row.periodLabel || String(row.year))}</td>
        <td>${row.ageLabel}</td>
        <td>${row.aliveLabel}</td>
        <td>${formatMoney(tableTarget / divisor)}</td>
        <td>${formatMoney(tableBaselineTarget / divisor)}</td>
        <td>${formatMoney(tableTotalIncome / divisor)}</td>
        <td>${formatMoney(surplusShortfall / divisor)}</td>
        <td>${formatMoney((row.customRequirementAdjustment || 0) / divisor)}</td>
        <td>${escapeHtml(row.activeAdjustmentDescriptions || "")}</td>
        <td>${formatMoney(row.lumpSumNetChange || 0)}</td>
        <td>${formatMoney(row.lumpSumRemoval || 0)}</td>
        <td>${formatMoney(row.lumpSumTax || 0)}</td>
        <td>${formatMoney(row.lumpSumNetProceeds || 0)}</td>
        <td>${escapeHtml(row.lumpSumDescription || "")}</td>
        <td>${formatMoney(row.lumpSumShortfall || 0)}</td>
        <td>${formatMoney(row.endingRRSP || row.remainingRRSP || 0)}</td>
        <td>${formatMoney(row.remainingTFSA || 0)}</td>
        <td>${formatMoney(row.remainingNonRegistered || 0)}</td>
        <td>${formatMoney((row.surplusSavingsReinvested || 0) / divisor)}</td>
        <td>${formatMoney((row.surplusSavingsWithdrawal || 0) / divisor)}</td>
        <td>${formatMoney(row.surplusSavingsBalance || 0)}</td>
      `;
      householdBody.appendChild(householdRow);

      const p1Row = document.createElement("tr");
      p1Row.innerHTML = `
        <td>${escapeHtml(row.periodLabel || String(row.year))}</td>
        <td>${p1Age}</td>
        <td>${formatMoney((row.p1_cpp || 0) / divisor)}</td>
        <td>${formatMoney((row.p1_oas || 0) / divisor)}</td>
        <td>${formatMoney((row.p1_dbPension || 0) / divisor)}</td>
        <td>${formatMoney((row.p1_other || 0) / divisor)}</td>
        <td>${formatMoney((row.p1_employment || 0) / divisor)}</td>
        <td>${formatMoney((row.p1RRIFMinimumWithdrawal || 0) / divisor)}</td>
        <td>${formatMoney((row.p1AdditionalRRSPWithdrawal || 0) / divisor)}</td>
        <td>${formatMoney((row.p1_tfsaWithdrawal || 0) / divisor)}</td>
        <td>${formatMoney((row.p1_nonRegisteredWithdrawal || 0) / divisor)}</td>
        <td>${formatMoney((row.p1TotalIncome || 0) / divisor)}</td>
        <td>${formatMoney(row.p1TaxableIncome || 0)}</td>
        <td>${formatMoney(row.p1TaxableLumpSum || 0)}</td>
        <td>${formatMoney(row.p1TotalTaxableIncome ?? row.p1TaxableIncome ?? 0)}</td>
        <td>${formatMoney(row.p1TotalIncomeTax ?? row.p1IncomeTax ?? 0)}</td>
        <td>${percent(row.p1AverageTaxRate || 0)}</td>
        <td>${formatMoney(row.openingP1RRSP || 0)}</td>
        <td>${formatMoney(row.endingP1RRSP || 0)}</td>
        <td>${formatMoney(row.endingP1TFSA || 0)}</td>
        <td>${formatMoney(row.endingP1NonRegistered || 0)}</td>
      `;
      p1Body.appendChild(p1Row);

      if (p2Body && isCoupleModeForDisplay()) {
        const p2Row = document.createElement("tr");
        p2Row.innerHTML = `
          <td>${escapeHtml(row.periodLabel || String(row.year))}</td>
          <td>${p2Age}</td>
          <td>${formatMoney((row.p2_cpp || 0) / divisor)}</td>
          <td>${formatMoney((row.p2_oas || 0) / divisor)}</td>
          <td>${formatMoney((row.p2_dbPension || 0) / divisor)}</td>
          <td>${formatMoney((row.p2_other || 0) / divisor)}</td>
          <td>${formatMoney((row.p2_employment || 0) / divisor)}</td>
          <td>${formatMoney((row.p2RRIFMinimumWithdrawal || 0) / divisor)}</td>
          <td>${formatMoney((row.p2AdditionalRRSPWithdrawal || 0) / divisor)}</td>
          <td>${formatMoney((row.p2_tfsaWithdrawal || 0) / divisor)}</td>
          <td>${formatMoney((row.p2_nonRegisteredWithdrawal || 0) / divisor)}</td>
          <td>${formatMoney((row.p2TotalIncome || 0) / divisor)}</td>
          <td>${formatMoney(row.p2TaxableIncome || 0)}</td>
        <td>${formatMoney(row.p2TaxableLumpSum || 0)}</td>
        <td>${formatMoney(row.p2TotalTaxableIncome ?? row.p2TaxableIncome ?? 0)}</td>
        <td>${formatMoney(row.p2TotalIncomeTax ?? row.p2IncomeTax ?? 0)}</td>
          <td>${percent(row.p2AverageTaxRate || 0)}</td>
          <td>${formatMoney(row.openingP2RRSP || 0)}</td>
          <td>${formatMoney(row.endingP2RRSP || 0)}</td>
          <td>${formatMoney(row.endingP2TFSA || 0)}</td>
          <td>${formatMoney(row.endingP2NonRegistered || 0)}</td>
        `;
        p2Body.appendChild(p2Row);
      }
    });
  }


  const rotatingAds = [
    { Title: "ABC Financial", image:"ad images/300x200.jpg" },
    { title: "Insurance partner", size: "300 x 250 or sponsored card", note: "Suggested use: life insurance, critical illness, or estate planning partner." },
    { title: "Mortgage / banking partner", size: "300 x 250 or sponsored card", note: "Suggested use: mortgage broker, banking, lending, or debt-management partner." }
  ];

  let rotatingAdIndex = 0;

  function updateRotatingAd() {
    const content = document.getElementById("rotatingAdContent");
    const note = document.getElementById("rotatingAdNote");
    if (!content || !note) return;
    const ad = rotatingAds[rotatingAdIndex % rotatingAds.length];
    content.style.opacity = "0";
    setTimeout(() => {
      
      content.innerHTML = '<span><span class="rotating-ad-title">' + escapeHtml(ad.title) + '</span><span class="rotating-ad-size">' + escapeHtml(ad.size) + '</span></span>';
      note.textContent = ad.note + " Rotates every 30 seconds.";
      content.style.opacity = "1";
      rotatingAdIndex += 1;
      
      
      note.textContent = ad.note + " Rotates every 30 seconds.";
      content.style.opacity = "1";
      rotatingAdIndex += 1;
    }, 250);
  }

  function startRotatingAds() {
    updateRotatingAd();
    setInterval(updateRotatingAd, 30000);
  }


  startRotatingAds();

  initialize();
function setupLegalAgreementModal() {
    const modal = document.getElementById("legalModal");
    const button = document.getElementById("agreeLegalBtn");

    if (!modal || !button) return;

    // Always show the agreement when the page loads
    modal.style.display = "flex";

    button.addEventListener("click", () => {
        modal.style.display = "none";
    });
}

window.addEventListener("load", () => {
    setupLegalAgreementModal();
});
