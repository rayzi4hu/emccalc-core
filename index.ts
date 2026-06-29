/**
 * emccalc-core - 电磁兼容 (EMC) 与射频 (RF) 单位换算核心算法库
 * 官方网站: https://emccalc.com
 */

// ==========================================
// 辅助工具函数
// ==========================================

/**
 * 格式化输出数字，保证精度的同时去除多余零，超出范围使用科学计数法
 */
export function formatNumber(num: number): number {
  if (num === 0) return 0;
  if (Math.abs(num) < 0.0001 || Math.abs(num) > 999999) {
    return parseFloat(num.toExponential(4));
  }
  return parseFloat(num.toFixed(6));
}

// ==========================================
// 1. RF 50Ω 系统联动换算
// ==========================================

export interface RF50Result {
  dbm: number;
  mw: number;
  dbuv: number;
  mv: number;
  dbua: number;
  ma: number;
}

/**
 * 基于 dBm 计算 RF 50Ω 系统中所有对应单位的值
 * @param baseDbm 基准 dBm 数值
 */
export function calculateRF50FromDbm(baseDbm: number): RF50Result {
  const mw = Math.pow(10, baseDbm / 10);
  const dbuv = baseDbm + 107;
  const dbua = baseDbm + 73;
  const mv = Math.pow(10, (dbuv - 60) / 20);
  const ma = Math.pow(10, (dbua - 60) / 20);

  return {
    dbm: formatNumber(baseDbm),
    mw: formatNumber(mw),
    dbuv: formatNumber(dbuv),
    mv: formatNumber(mv),
    dbua: formatNumber(dbua),
    ma: formatNumber(ma)
  };
}

/**
 * 射频 50Ω 系统多单位任意输入换算主函数
 * @param value 输入的数值
 * @param unit 输入数值的单位 ('dbm' | 'mw' | 'dbuv' | 'mv' | 'dbua' | 'ma')
 */
export function convertRF50(value: number, unit: 'dbm' | 'mw' | 'dbuv' | 'mv' | 'dbua' | 'ma'): RF50Result {
  let baseDbm = 0;
  switch (unit) {
    case 'dbm':
      baseDbm = value;
      break;
    case 'mw':
      baseDbm = 10 * Math.log10(value);
      break;
    case 'dbuv':
      baseDbm = value - 107;
      break;
    case 'mv':
      baseDbm = 20 * Math.log10(value) - 47;
      break;
    case 'dbua':
      baseDbm = value - 73;
      break;
    case 'ma':
      baseDbm = 20 * Math.log10(value) - 13;
      break;
  }
  return calculateRF50FromDbm(baseDbm);
}

// ==========================================
// 2. 电压单位联动换算
// ==========================================

export interface VoltageResult {
  v: number;
  mv: number;
  uv: number;
  dbv: number;
  dbmv: number;
  dbuv: number;
}

/**
 * 基于伏特 (V) 换算所有电压单位
 */
export function calculateVoltageFromVolts(v: number): VoltageResult {
  const dbv = 20 * Math.log10(v);
  return {
    v: formatNumber(v),
    mv: formatNumber(v * 1e3),
    uv: formatNumber(v * 1e6),
    dbv: formatNumber(dbv),
    dbmv: formatNumber(dbv + 60),
    dbuv: formatNumber(dbv + 120)
  };
}

export function convertVoltage(value: number, unit: 'v' | 'mv' | 'uv' | 'dbv' | 'dbmv' | 'dbuv'): VoltageResult {
  let volts = 0;
  switch (unit) {
    case 'v': volts = value; break;
    case 'mv': volts = value * 1e-3; break;
    case 'uv': volts = value * 1e-6; break;
    case 'dbv': volts = Math.pow(10, value / 20); break;
    case 'dbmv': volts = Math.pow(10, (value - 60) / 20); break;
    case 'dbuv': volts = Math.pow(10, (value - 120) / 20); break;
  }
  return calculateVoltageFromVolts(volts);
}

// ==========================================
// 3. 电流单位联动换算
// ==========================================

export interface CurrentResult {
  a: number;
  ma: number;
  ua: number;
  dba: number;
  dbma: number;
  dbua: number;
}

/**
 * 基于安培 (A) 换算所有电流单位
 */
export function calculateCurrentFromAmps(a: number): CurrentResult {
  const dba = 20 * Math.log10(a);
  return {
    a: formatNumber(a),
    ma: formatNumber(a * 1e3),
    ua: formatNumber(a * 1e6),
    dba: formatNumber(dba),
    dbma: formatNumber(dba + 60),
    dbua: formatNumber(dba + 120)
  };
}

export function convertCurrent(value: number, unit: 'a' | 'ma' | 'ua' | 'dba' | 'dbma' | 'dbua'): CurrentResult {
  let amps = 0;
  switch (unit) {
    case 'a': amps = value; break;
    case 'ma': amps = value * 1e-3; break;
    case 'ua': amps = value * 1e-6; break;
    case 'dba': amps = Math.pow(10, value / 20); break;
    case 'dbma': amps = Math.pow(10, (value - 60) / 20); break;
    case 'dbua': amps = Math.pow(10, (value - 120) / 20); break;
  }
  return calculateCurrentFromAmps(amps);
}

// ==========================================
// 4. 功率单位联动换算
// ==========================================

export interface PowerResult {
  w: number;
  mw: number;
  uw: number;
  dbw: number;
  dbmw: number;
}

/**
 * 基于瓦特 (W) 换算所有功率单位
 */
export function calculatePowerFromWatts(w: number): PowerResult {
  const dbw = 10 * Math.log10(w);
  return {
    w: formatNumber(w),
    mw: formatNumber(w * 1e3),
    uw: formatNumber(w * 1e6),
    dbw: formatNumber(dbw),
    dbmw: formatNumber(dbw + 30)
  };
}

export function convertPower(value: number, unit: 'w' | 'mw' | 'uw' | 'dbw' | 'dbmw'): PowerResult {
  let watts = 0;
  switch (unit) {
    case 'w': watts = value; break;
    case 'mw': watts = value * 1e-3; break;
    case 'uw': watts = value * 1e-6; break;
    case 'dbw': watts = Math.pow(10, value / 10); break;
    case 'dbmw': watts = Math.pow(10, (value - 30) / 10); break;
  }
  return calculatePowerFromWatts(watts);
}

// ==========================================
// 5. 波长与天线效应计算
// ==========================================

export interface WavelengthResult {
  wavelength: number;          // 自由空间波长 (m)
  halfLambda: number;          // 1/2 波长 - 偶极子天线谐振长度 (m)
  quarterLambda: number;       // 1/4 波长 - 单极子天线谐振长度 (m)
  slotLeakageSize: number;     // 1/20 波长 - 最大允许屏蔽体孔缝缝隙大小 (m)
}

/**
 * 根据频率和介质的速度因子计算波长和天线效应尺寸
 * @param freqMhz 频率 (MHz)
 * @param velocityFactor 速度因子 (0.01 到 1.0，自由空间为 1.0)
 */
export function calculateWavelength(freqMhz: number, velocityFactor = 1.0): WavelengthResult {
  const c = 299792458; // 光速 (m/s)
  const wavelength = (c * velocityFactor) / (freqMhz * 1e6);

  return {
    wavelength: formatNumber(wavelength),
    halfLambda: formatNumber(wavelength / 2),
    quarterLambda: formatNumber(wavelength / 4),
    slotLeakageSize: formatNumber(wavelength / 20)
  };
}

// ==========================================
// 6. 天线系数与电场强度换算 (Antenna Factor)
// ==========================================

export interface AntennaFactorResult {
  fieldStrengthDbuvm: number;  // 电场强度 (dBµV/m)
  fieldStrengthVvm: number;    // 电场强度 (V/m)
  receiverVoltsDbuv: number;   // 接收机读数 (dBµV)
  antennaFactorDb: number;     // 天线系数 (dB/m)
}

/**
 * 根据接收机读数和天线系数计算电场强度 (E-field)
 * 公式: E (dBµV/m) = V (dBµV) + AF (dB/m)
 * @param receiverVoltsDbuv 接收机输入电压 (dBµV)
 * @param antennaFactorDb 天线系数 (dB/m)
 */
export function calculateFieldStrength(receiverVoltsDbuv: number, antennaFactorDb: number): AntennaFactorResult {
  const fieldStrengthDbuvm = receiverVoltsDbuv + antennaFactorDb;
  const fieldStrengthVvm = Math.pow(10, (fieldStrengthDbuvm - 120) / 20);

  return {
    fieldStrengthDbuvm: formatNumber(fieldStrengthDbuvm),
    fieldStrengthVvm: formatNumber(fieldStrengthVvm),
    receiverVoltsDbuv: formatNumber(receiverVoltsDuvm(receiverVoltsDbuv)), // 辅助保护输入
    antennaFactorDb: formatNumber(antennaFactorDb)
  };
}

function receiverVoltsDuvm(v: number): number { return v; }

// ==========================================
// 7. 测试距离电场强度外推换算 (Distance Extrapolation)
// ==========================================

/**
 * 根据源距离电场强度，按对数比例外推计算新距离下的电场强度 (自由空间衰减按 20dB/dec 估算)
 * 公式: E_new = E_old - 20 * log10(D_new / D_old)
 * @param sourceDbuvm 源距离下的电场强度 (dBµV/m)
 * @param sourceDist 米 (m)
 * @param targetDist 目标距离 (m)
 */
export function extrapolateFieldStrength(sourceDbuvm: number, sourceDist: number, targetDist: number): number {
  if (sourceDist <= 0 || targetDist <= 0) return 0;
  const targetDbuvm = sourceDbuvm - 20 * Math.log10(targetDist / sourceDist);
  return formatNumber(targetDbuvm);
}

// ==========================================
// 8. 驻波比与回波损耗换算 (VSWR & Return Loss)
// ==========================================

export interface VswrResult {
  vswr: number;                // 电压驻波比
  returnLossDb: number;        // 回波损耗 (dB)
  reflectionCoefficient: number; // 反射系数 (Gamma)
  mismatchLossDb: number;      // 失配损耗 (dB)
}

/**
 * 从 VSWR 计算回波损耗等相关射频参数
 */
export function calculateFromVswr(vswr: number): VswrResult {
  if (vswr <= 1) vswr = 1.0001;
  const gamma = (vswr - 1) / (vswr + 1);
  const returnLoss = -20 * Math.log10(gamma);
  const mismatchLoss = -10 * Math.log10(1 - Math.pow(gamma, 2));

  return {
    vswr: formatNumber(vswr),
    returnLossDb: formatNumber(returnLoss),
    reflectionCoefficient: formatNumber(gamma),
    mismatchLossDb: formatNumber(mismatchLoss)
  };
}

/**
 * 从回波损耗 (Return Loss) 计算 VSWR 等相关射频参数
 */
export function calculateFromReturnLoss(rlDb: number): VswrResult {
  if (rlDb <= 0) rlDb = 0.0001;
  const gamma = Math.pow(10, -rlDb / 20);
  const vswr = (1 + gamma) / (1 - gamma);
  const mismatchLoss = -10 * Math.log10(1 - Math.pow(gamma, 2));

  return {
    vswr: formatNumber(vswr),
    returnLossDb: formatNumber(rlDb),
    reflectionCoefficient: formatNumber(gamma),
    mismatchLossDb: formatNumber(mismatchLoss)
  };
}

// ==========================================
// 9. 自由空间远场电磁转换 (E-Field & H-Field)
// ==========================================

/**
 * 自由空间（波阻抗 ~377 欧姆）远场条件下，电场强度 (E) 与磁场强度 (H) 互转
 * 公式: E (dBµV/m) = H (dBµA/m) + 51.5
 * @param value 输入电场或磁场值 (dB)
 * @param fromUnit 输入单位 ('dbuvm' | 'dbuam')
 */
export function convertFieldEH(value: number, fromUnit: 'dbuvm' | 'dbuam'): number {
  if (fromUnit === 'dbuam') {
    return formatNumber(value + 51.5);
  } else {
    return formatNumber(value - 51.5);
  }
}

// ==========================================
// 10. 磁场强度 (H) 与磁感应强度 (B) 换算
// ==========================================

export interface BFieldResult {
  t: number;
  ut: number;
  nt: number;
  pt: number;
  dbpt: number;
  dbuam: number;
}

/**
 * 磁性参数转换主函数 (基于空气介质，磁导率 u0 = 4 * pi * 1e-7 H/m)
 * 支持特斯拉 (T), 微特 (uT), 纳特 (nT), 皮特 (pT), dBpT, dBµA/m 任意输入互转
 * 公式: B (dBpT) = H (dBµA/m) + 1.9842
 */
export function convertBField(value: number, unit: 't' | 'ut' | 'nt' | 'pt' | 'dbpt' | 'dbuam'): BFieldResult {
  let baseTesla = 0;
  
  switch (unit) {
    case 't':
      baseTesla = value;
      break;
    case 'ut':
      baseTesla = value * 1e-6;
      break;
    case 'nt':
      baseTesla = value * 1e-9;
      break;
    case 'pt':
      baseTesla = value * 1e-12;
      break;
    case 'dbpt':
      baseTesla = Math.pow(10, (value - 120) / 20) * 1e-12;
      break;
    case 'dbuam':
      const dbptVal = value + 1.9842;
      baseTesla = Math.pow(10, (dbptVal - 120) / 20) * 1e-12;
      break;
  }

  const pt = baseTesla * 1e12;
  const dbpt = pt > 0 ? 20 * Math.log10(pt) : -120;
  const dbuam = dbpt - 1.9842;

  return {
    t: formatNumber(baseTesla),
    ut: formatNumber(baseTesla * 1e6),
    nt: formatNumber(baseTesla * 1e9),
    pt: formatNumber(pt),
    dbpt: formatNumber(dbpt),
    dbuam: formatNumber(dbuam)
  };
}

// ==========================================
// 11. 磁场强度联动换算 (H-Field)
// ==========================================

export interface HFieldResult {
  am: number;
  mam: number;
  uam: number;
  dbam: number;
  dbmam: number;
  dbuam: number;
}

export function calculateHFieldFromAm(am: number): HFieldResult {
  const dbam = am > 0 ? 20 * Math.log10(am) : -120;
  return {
    am: formatNumber(am),
    mam: formatNumber(am * 1e3),
    uam: formatNumber(am * 1e6),
    dbam: formatNumber(dbam),
    dbmam: formatNumber(dbam + 60),
    dbuam: formatNumber(dbam + 120)
  };
}

export function convertHField(value: number, unit: 'am' | 'mam' | 'uam' | 'dbam' | 'dbmam' | 'dbuam'): HFieldResult {
  let am = 0;
  switch (unit) {
    case 'am': am = value; break;
    case 'mam': am = value * 1e-3; break;
    case 'uam': am = value * 1e-6; break;
    case 'dbam': am = Math.pow(10, value / 20); break;
    case 'dbmam': am = Math.pow(10, (value - 60) / 20); break;
    case 'dbuam': am = Math.pow(10, (value - 120) / 20); break;
  }
  return calculateHFieldFromAm(am);
}

// ==========================================
// 12. 电容单位联动换算 (Capacitance)
// ==========================================

export interface CapacitanceResult {
  f: number;
  mf: number;
  uf: number;
  nf: number;
  pf: number;
  ff: number;
}

export function calculateCapacitanceFromFarads(f: number): CapacitanceResult {
  return {
    f: formatNumber(f),
    mf: formatNumber(f * 1e3),
    uf: formatNumber(f * 1e6),
    nf: formatNumber(f * 1e9),
    pf: formatNumber(f * 1e12),
    ff: formatNumber(f * 1e15)
  };
}

export function convertCapacitance(value: number, unit: 'f' | 'mf' | 'uf' | 'nf' | 'pf' | 'ff'): CapacitanceResult {
  let f = 0;
  switch (unit) {
    case 'f': f = value; break;
    case 'mf': f = value * 1e-3; break;
    case 'uf': f = value * 1e-6; break;
    case 'nf': f = value * 1e-9; break;
    case 'pf': f = value * 1e-12; break;
    case 'ff': f = value * 1e-15; break;
  }
  return calculateCapacitanceFromFarads(f);
}


