// 台灣身分證號碼地區對照表
const ID_REGION_MAPPING = {
	// 北部地區
	A: { region: "north", city: "台北市" },
	F: { region: "north", city: "新北市" },
	O: { region: "north", city: "新竹市" },
	J: { region: "north", city: "新竹縣" },
	K: { region: "north", city: "基隆市" },
	H: { region: "north", city: "桃園市" },

	// 中部地區
	B: { region: "central", city: "台中市" },
	M: { region: "central", city: "苗栗縣" },
	N: { region: "central", city: "彰化縣" },
	P: { region: "central", city: "南投縣" },
	Q: { region: "central", city: "雲林縣" },

	// 南部地區
	D: { region: "south", city: "台南市" },
	E: { region: "south", city: "高雄市" },
	I: { region: "south", city: "嘉義市" },
	R: { region: "south", city: "嘉義縣" },
	S: { region: "south", city: "屏東縣" },
	T: { region: "south", city: "澎湖縣" },

	// 東部地區
	G: { region: "east", city: "宜蘭縣" },
	C: { region: "east", city: "基隆市" }, // 基隆有時歸類為東部
	U: { region: "east", city: "花蓮縣" },
	V: { region: "east", city: "台東縣" },

	// 外島特殊處理
	W: { region: "south", city: "金門縣" }, // 歸類到南部
	X: { region: "south", city: "連江縣" }, // 歸類到南部
	Y: { region: "central", city: "陽明山" }, // 歸類到中部
	Z: { region: "north", city: "台北市" }, // 歸類到北部
};

/**
 * 驗證台灣身分證號碼格式
 * @param {string} idNumber - 身分證號碼
 * @returns {boolean} - 是否為有效格式
 */
export function validateIdFormat(idNumber) {
	if (!idNumber || typeof idNumber !== "string") {
		return false;
	}

	// 移除空格並轉大寫
	const cleanId = idNumber.replace(/\s/g, "").toUpperCase();

	// 檢查格式：第一位為英文字母，後面9位為數字
	const idRegex = /^[A-Z][12][0-9]{8}$/;
	return idRegex.test(cleanId);
}

/**
 * 根據身分證號碼取得地區資訊
 * @param {string} idNumber - 身分證號碼
 * @returns {object|null} - 地區資訊物件或null
 */
export function getRegionFromId(idNumber) {
	if (!validateIdFormat(idNumber)) {
		return null;
	}

	const cleanId = idNumber.replace(/\s/g, "").toUpperCase();
	const firstChar = cleanId.charAt(0);

	return ID_REGION_MAPPING[firstChar] || null;
}

/**
 * 檢查身分證號碼是否符合指定地區
 * @param {string} idNumber - 身分證號碼
 * @param {string} requiredRegion - 需要的地區 (north/central/south/east)
 * @returns {boolean} - 是否符合地區要求
 */
export function isIdFromRegion(idNumber, requiredRegion) {
	const regionInfo = getRegionFromId(idNumber);
	return regionInfo && regionInfo.region === requiredRegion;
}

/**
 * 檢查票券是否需要地區驗證
 * @param {object} ticket - 票券物件
 * @returns {boolean} - 是否需要地區驗證
 */
export function requiresRegionalVerification(ticket) {
	if (!ticket || !ticket.ticketName) {
		return false;
	}

	// 檢查票券名稱是否包含優待票相關關鍵字
	const preferentialKeywords = [
		"優待票",
		"優惠票",
		"在地票",
		"當地票",
		"居民票",
	];
	const ticketName = ticket.ticketName;

	return preferentialKeywords.some((keyword) => ticketName.includes(keyword));
}

/**
 * 檢查票券是否需要年齡驗證
 * @param {object} ticket - 票券物件
 * @returns {boolean} - 是否需要年齡驗證
 */
export function requiresAgeVerification(ticket) {
	if (!ticket || !ticket.ticketName) {
		return false;
	}

	// 檢查票券名稱是否包含年齡相關關鍵字
	const ageKeywords = ["學生票", "兒童票", "敬老票", "長者票", "銀髮票"];
	const ticketName = ticket.ticketName;

	return ageKeywords.some((keyword) => ticketName.includes(keyword));
}

/**
 * 根據生日計算年齡
 * @param {string} birthday - 生日 (YYYYMMDD格式)
 * @returns {number} - 年齡
 */
export function calculateAge(birthday) {
	if (!birthday || typeof birthday !== "string") {
		return -1;
	}

	// 確保生日格式為 YYYYMMDD
	const cleanBirthday = birthday.replace(/\D/g, "");
	if (cleanBirthday.length !== 8) {
		return -1;
	}

	const year = parseInt(cleanBirthday.substring(0, 4));
	const month = parseInt(cleanBirthday.substring(4, 6)) - 1; // 月份從0開始
	const day = parseInt(cleanBirthday.substring(6, 8));

	const birthDate = new Date(year, month, day);
	const today = new Date();

	let age = today.getFullYear() - birthDate.getFullYear();
	const monthDiff = today.getMonth() - birthDate.getMonth();

	// 如果還沒到生日，年齡減1
	if (
		monthDiff < 0 ||
		(monthDiff === 0 && today.getDate() < birthDate.getDate())
	) {
		age--;
	}

	return age;
}

/**
 * 根據票券類型獲取年齡限制
 * @param {object} ticket - 票券物件
 * @returns {object|null} - 年齡限制 {minAge, maxAge} 或 null
 */
export function getAgeRequirement(ticket) {
	if (!ticket || !ticket.ticketName) {
		return null;
	}

	const ticketName = ticket.ticketName;

	// 學生票：12-22歲
	if (ticketName.includes("學生票")) {
		return { minAge: 12, maxAge: 22, type: "學生票" };
	}

	// 兒童票：6-12歲
	if (ticketName.includes("兒童票")) {
		return { minAge: 6, maxAge: 12, type: "兒童票" };
	}

	// 敬老票：65歲以上
	if (
		ticketName.includes("敬老票") ||
		ticketName.includes("長者票") ||
		ticketName.includes("銀髮票")
	) {
		return { minAge: 65, maxAge: null, type: "敬老票" };
	}

	return null;
}

/**
 * 驗證年齡是否符合票券要求
 * @param {string} birthday - 生日 (YYYYMMDD格式)
 * @param {object} ticket - 票券物件
 * @returns {object} - 驗證結果
 */
export function validateAgeEligibility(birthday, ticket) {
	const result = {
		isValid: false,
		message: "",
		age: null,
		requirement: null,
		requiresVerification: false,
	};

	// 檢查是否需要年齡驗證
	result.requiresVerification = requiresAgeVerification(ticket);

	if (!result.requiresVerification) {
		result.isValid = true;
		result.message = "此票券無年齡限制";
		return result;
	}

	// 計算年齡
	const age = calculateAge(birthday);
	if (age < 0) {
		result.message = "生日格式不正確或無效";
		return result;
	}

	result.age = age;

	// 獲取年齡要求
	const requirement = getAgeRequirement(ticket);
	result.requirement = requirement;

	if (!requirement) {
		result.message = "無法識別票券年齡要求";
		return result;
	}

	// 檢查年齡是否符合
	const meetsMinAge = requirement.minAge ? age >= requirement.minAge : true;
	const meetsMaxAge = requirement.maxAge ? age <= requirement.maxAge : true;

	if (meetsMinAge && meetsMaxAge) {
		result.isValid = true;
		if (requirement.maxAge) {
			result.message = `年齡驗證通過！您今年${age}歲，符合${requirement.type}資格（${requirement.minAge}-${requirement.maxAge}歲）`;
		} else {
			result.message = `年齡驗證通過！您今年${age}歲，符合${requirement.type}資格（${requirement.minAge}歲以上）`;
		}
	} else {
		result.isValid = false;
		if (requirement.maxAge) {
			result.message = `很抱歉，您今年${age}歲，不符合${requirement.type}資格（需${requirement.minAge}-${requirement.maxAge}歲）`;
		} else {
			result.message = `很抱歉，您今年${age}歲，不符合${requirement.type}資格（需${requirement.minAge}歲以上）`;
		}
	}

	return result;
}

/**
 * 驗證身分證與票券地區是否匹配
 * @param {string} idNumber - 身分證號碼
 * @param {object} ticket - 票券物件
 * @param {string} ticketRegion - 票券所屬地區
 * @returns {object} - 驗證結果
 */
export function validateTicketEligibility(idNumber, ticket, ticketRegion) {
	const result = {
		isValid: false,
		message: "",
		userRegion: null,
		ticketRegion: ticketRegion,
		requiresVerification: false,
	};

	// 檢查是否需要地區驗證
	result.requiresVerification = requiresRegionalVerification(ticket);

	if (!result.requiresVerification) {
		// 不需要地區驗證，直接通過
		result.isValid = true;
		result.message = "此票券無地區限制";
		return result;
	}

	// 驗證身分證格式
	if (!validateIdFormat(idNumber)) {
		result.message = "身分證號碼格式不正確";
		return result;
	}

	// 取得用戶地區
	const userRegionInfo = getRegionFromId(idNumber);
	if (!userRegionInfo) {
		result.message = "無法識別身分證地區";
		return result;
	}

	result.userRegion = userRegionInfo.region;

	// 檢查地區是否匹配
	if (userRegionInfo.region === ticketRegion) {
		result.isValid = true;
		result.message = `驗證成功！您的身分證歸屬於${
			userRegionInfo.city
		}，符合${getRegionDisplayName(ticketRegion)}優待票資格`;
	} else {
		result.isValid = false;
		result.message = `很抱歉，您的身分證歸屬於${
			userRegionInfo.city
		}(${getRegionDisplayName(
			userRegionInfo.region
		)})，不符合${getRegionDisplayName(ticketRegion)}優待票資格`;
	}

	return result;
}

/**
 * 綜合驗證票券資格（包含地區和年齡驗證）
 * @param {string} idNumber - 身分證號碼
 * @param {string} birthday - 生日 (YYYYMMDD格式)
 * @param {object} ticket - 票券物件
 * @param {string} ticketRegion - 票券所屬地區
 * @returns {object} - 綜合驗證結果
 */
export function validateComprehensiveEligibility(
	idNumber,
	birthday,
	ticket,
	ticketRegion
) {
	const result = {
		isValid: false,
		message: "",
		regionalResult: null,
		ageResult: null,
		requiresRegionalVerification: false,
		requiresAgeVerification: false,
	};

	// 檢查是否需要各種驗證
	result.requiresRegionalVerification = requiresRegionalVerification(ticket);
	result.requiresAgeVerification = requiresAgeVerification(ticket);

	// 如果都不需要驗證，直接通過
	if (!result.requiresRegionalVerification && !result.requiresAgeVerification) {
		result.isValid = true;
		result.message = "此票券無特殊限制";
		return result;
	}

	const validationResults = [];

	// 執行地區驗證
	if (result.requiresRegionalVerification) {
		const regionalResult = validateTicketEligibility(
			idNumber,
			ticket,
			ticketRegion
		);
		result.regionalResult = regionalResult;

		if (!regionalResult.isValid) {
			result.isValid = false;
			result.message = regionalResult.message;
			return result;
		}
		validationResults.push(regionalResult.message);
	}

	// 執行年齡驗證
	if (result.requiresAgeVerification) {
		const ageResult = validateAgeEligibility(birthday, ticket);
		result.ageResult = ageResult;

		if (!ageResult.isValid) {
			result.isValid = false;
			result.message = ageResult.message;
			return result;
		}
		validationResults.push(ageResult.message);
	}

	// 如果所有驗證都通過
	result.isValid = true;
	if (validationResults.length > 0) {
		result.message = validationResults.join("；");
	} else {
		result.message = "驗證通過";
	}

	return result;
}

/**
 * 取得地區顯示名稱
 * @param {string} regionId - 地區ID
 * @returns {string} - 地區顯示名稱
 */
export function getRegionDisplayName(regionId) {
	const regionNames = {
		north: "北部",
		central: "中部",
		south: "南部",
		east: "東部",
	};

	return regionNames[regionId] || regionId;
}

/**
 * 取得所有地區對照表（用於測試或debug）
 * @returns {object} - 完整的地區對照表
 */
export function getAllRegionMappings() {
	return ID_REGION_MAPPING;
}
