# emccalc-core (简体中文)

一个干净、零依赖的 JavaScript/TypeScript 核心数学计算库，专注于电磁兼容 (EMC) 与射频 (RF) 单位换算。

🚀 **本核心算法引擎用于驱动 [EMCCalc (emccalc.com)](https://emccalc.com/zh/) 官网上的在线计算工具**。

---

语言选择: [English](./README.md) | **简体中文**

---

## 技术参考：数学公式与物理推导

本库严格遵循行业标准公式实现。即使你不直接在项目中使用该 npm 包，也可以将此部分作为日常工程设计的速查手册。

### 1. 基础电学与射频单位换算 (电压、电流、功率及50Ω系统)
在标准的 $50\ \Omega$ 射频系统下，功率（$dBm$）、电压（$dB\mu V$）和电流（$dB\mu A$）通过欧姆定律和焦耳定律相互关联：

#### A. 射频 50Ω 系统矩阵
- **$dB\mu V$ 换算为 $dBm$**:
  $$dBm = dB\mu V - 107$$
- **$dB\mu A$ 换算为 $dBm$**:
  $$dBm = dB\mu A - 73$$
- **$dB\mu A$ 换算为 $dB\mu V$**:
  $$dB\mu V = dB\mu A + 34\ \ (\text{由于 } R = 50\ \Omega \Rightarrow 20\log_{10}(50) \approx 34\ dB)$$

#### B. 电压单位
- **$dB\mu V$ 换算为 毫伏 ($mV$)**:
  $$mV = 10^{\frac{dB\mu V - 60}{20}}\ \ \Longleftrightarrow\ \ dB\mu V = 20\log_{10}(mV) + 60$$
- **$dBV$ 换算为 伏特 ($V$)**:
  $$V = 10^{\frac{dBV}{20}}\ \ \Longleftrightarrow\ \ dBV = 20\log_{10}(V)$$
- **$dBmV$ 换算为 $dB\mu V$**:
  $$dB\mu V = dBmV + 60\ \ \Longleftrightarrow\ \ dBmV = dB\mu V - 60$$
- **微伏 ($\mu V$) 换算为 $dB\mu V$**:
  $$dB\mu V = 20\log_{10}(\mu V)\ \ \Longleftrightarrow\ \ \mu V = 10^{\frac{dB\mu V}{20}}$$

#### C. 电流单位
- **$dB\mu A$ 换算为 毫安 ($mA$)**:
  $$mA = 10^{\frac{dB\mu A - 60}{20}}\ \ \Longleftrightarrow\ \ dB\mu A = 20\log_{10}(mA) + 60$$
- **毫安 ($mA$) 换算为 $dBmA$**:
  $$dBmA = 20\log_{10}(mA)\ \ \Longleftrightarrow\ \ mA = 10^{\frac{dBmA}{20}}$$
- **微安 ($\mu A$) 换算为 $dB\mu A$**:
  $$dB\mu A = 20\log_{10}(\mu A)\ \ \Longleftrightarrow\ \ \mu A = 10^{\frac{dB\mu A}{20}}$$

#### D. 功率单位
- **功率 $dBm$ 换算为 毫瓦 ($mW$)**:
  $$mW = 10^{\frac{dBm}{10}}\ \ \Longleftrightarrow\ \ dBm = 10\log_{10}(mW)$$
- **瓦特 ($W$) 换算为 $dBW$**:
  $$dBW = 10\log_{10}(W)\ \ \Longleftrightarrow\ \ W = 10^{\frac{dBW}{10}}$$
- **微瓦 ($\mu W$) 换算为 $dB\mu W$**:
  $$dB\mu W = 10\log_{10}(\mu W)\ \ \Longleftrightarrow\ \ \mu W = 10^{\frac{dB\mu W}{10}}$$

---

### 2. 波长与频率换算
电磁波在自由空间或介质中的传播满足以下物理规律：
$$f \cdot \lambda = v = c \cdot VF$$

其中：
- $c \approx 299,792,458\ m/s$ (真空中光速)
- $f$ 为工作频率，单位为赫兹 ($Hz$)
- $\lambda$ 为电磁波长，单位为米 ($m$)
- $VF$ 为介质的速度因子（介电常数影响，自由空间为 1.0）

#### 换算公式 (当频率单位为 $MHz$ 时):
- **自由空间波长 ($\lambda$)**:
  $$\lambda\ (m) = \frac{299.792458 \times VF}{f\ (MHz)}$$
- **半波对称偶极子天线谐振长度**:
  $$L_{1/2}\ (m) = \frac{\lambda}{2} \approx \frac{150 \times VF}{f\ (MHz)}$$
- **1/4 波长单极子鞭状天线谐振长度**:
  $$L_{1/4}\ (m) = \frac{\lambda}{4} \approx \frac{75 \times VF}{f\ (MHz)}$$
- **最大允许屏蔽体孔缝泄漏尺寸限制 (1/20 波长准则)**:
  $$L_{leakage}\ (m) = \frac{\lambda}{20}$$

---

### 3. 天线系数与电场强度换算
天线系数（$AF$，单位 $dB/m$）定义为入射电场强度（$E$，单位 $V/m$）与天线端口输出电压（$V_{rec}$，单位 $V$）的比值：
$$AF = \frac{E}{V_{rec}}$$

采用电磁兼容实验室常用的分贝对数单位表示时，换算非常简单：
$$E\ (dB\mu V/m) = V_{rec}\ (dB\mu V) + AF\ (dB/m)$$

#### 转换为线性场强单位 ($V/m$):
$$E\ (V/m) = 10^{\frac{E\ (dB\mu V/m) - 120}{20}}$$

---

### 4. 测试距离电场强度外推换算
当我们需要在不同的测试距离之间（例如标准限值在 $3\ m$ 和 $10\ m$ 之间转换）推算场强时，我们假设波在远场传播，满足反比定律（自由空间下每十倍距离衰减 $20\ dB$）：
$$\frac{E_2}{E_1} = \frac{d_1}{d_2}$$

转换为分贝形式：
$$E_2\ (dB\mu V/m) = E_1\ (dB\mu V/m) - 20 \log_{10}\left(\frac{d_2}{d_1}\right)$$

---

### 5. 阻抗失配矩阵 (VSWR)
反射参数用于描述射频能量在接口处的反射比例：

- **反射系数 ($\Gamma$)**:
  $$\Gamma = \frac{VSWR - 1}{VSWR + 1}$$
- **回波损耗 ($RL$, 单位 $dB$)**:
  $$RL = -20 \log_{10}(|\Gamma|)$$
- **失配损耗 ($ML$, 单位 $dB$)**:
  $$ML = -10 \log_{10}(1 - |\Gamma|^2)$$

---

### 6. 自由空间远场电场与磁场互转
在自由空间（真空或空气介质，特征阻抗 $Z_0 \approx 120\pi \approx 377\ \Omega$）的远场条件下，电场强度（$E$）与磁场强度（$H$）的比值恒定：
$$E = H \cdot Z_0 \approx H \cdot 377$$

转换为分贝形式：
$$E\ (dB\mu V/m) = H\ (dB\mu A/m) + 20 \log_{10}(377) \approx H\ (dB\mu A/m) + 51.5$$

---

### 7. 磁场强度 (H) 与磁感应强度 (B) 互转
在非磁性介质（如空气）中，磁感应强度（$B$，特斯拉）与磁场强度（$H$，$A/m$）通过真空磁导率（$\mu_0 = 4\pi \times 10^{-7}\ H/m$）关联：
$$B = \mu_0 \cdot H$$

#### 换算为分贝对数单位：
- **换算为 $dBpT$ (皮特斯拉, $1\ pT = 10^{-12}\ T$)**:
  $$B(dBpT) = H(dB\mu A/m) + 20 \log_{10}\left(4\pi \times 10^{-7} \times 10^{12}\right) - 120 = H(dB\mu A/m) + 1.9842 \approx H(dB\mu A/m) + 2$$
  即：
  $$dBpT \approx dB\mu A/m + 2$$
- **换算为 $dB\mu T$ (微特斯拉, $1\ \mu T = 10^{-6}\ T$)**:
  $$dB\mu T \approx dB\mu A/m - 118$$

---

### 8. 磁场强度 (H-Field) 分贝换算
磁场强度 $H$ 的线性单位为安培每米 ($A/m$)，对数分贝单位为分贝微安每米 ($dB\mu A/m$，以 $1\ \mu A/m = 10^{-6}\ A/m$ 为基准)：
- **$A/m$ 换算为 $dB\mu A/m$**:
  $$H(dB\mu A/m) = 20 \log_{10}\left(\frac{H(A/m)}{10^{-6}}\right) = 20 \log_{10}(H(A/m)) + 120$$
- **$dBmA/m$ 换算为 $dB\mu A/m$**:
  $$H(dB\mu A/m) = H(dBmA/m) + 60$$
- **$dB A/m$ 换算为 $dB\mu A/m$**:
  $$H(dB\mu A/m) = H(dB A/m) + 120$$

---

### 9. 电容单位前缀换算
电容单位采用标准的公制前缀，以法拉 ($F$) 为基准，进行纯线性缩放：
- **毫法 ($mF$)**: $1\ mF = 10^{-3}\ F$
- **微法 ($\mu F$)**: $1\ \mu F = 10^{-6}\ F$
- **纳法 ($nF$)**: $1\ nF = 10^{-9}\ F$
- **皮法 ($pF$)**: $1\ pF = 10^{-12}\ F$
- **飞法 ($fF$)**: $1\ fF = 10^{-15}\ F$

---

## 安装

```bash
npm install emccalc-core
```

---

## 快速上手

### 1. 射频 50Ω 系统换算

```typescript
import { convertRF50 } from 'emccalc-core';

// 将 120 dBµV 的接收机读数转换为其他所有射频单位
const result = convertRF50(120, 'dbuv');

console.log(result);
/*
输出:
{
  dbm: 13,
  mw: 19.9526,
  dbuv: 120,
  mv: 1000,
  dbua: 86,
  ma: 20
}
*/
```

### 2. 电压换算

```typescript
import { convertVoltage } from 'emccalc-core';

// 将 1 V 电压转换为其他所有子单位及分贝值
const voltsResult = convertVoltage(1, 'v');
console.log(voltsResult);
/*
输出:
{
  v: 1,
  mv: 1000,
  uv: 1000000,
  dbv: 0,
  dbmv: 60,
  dbuv: 120
}
*/
```

---

## 官方文档与在线查询

如需体验交互式计算器、EMC限值数据库（CISPR 25、EN 55032、ECE R10等）以及完整的公式步骤讲解，请访问官方网站：

- 🌐 [EMCCalc - 电磁兼容单位换算与标准速查网 (中文)](https://emccalc.com/zh/)
- 🌐 [EMCCalc - Online EMC Calculators (English)](https://emccalc.com)

---

## 开源协议

本项目基于 [MIT License](LICENSE) 开源协议发布。
