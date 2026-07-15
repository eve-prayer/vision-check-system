import { useNavigate } from 'react-router-dom';
import { useStore } from '@/store/useStore';
import { Maximize, Menu, Upload, Printer, RefreshCw } from 'lucide-react';

export default function ReportPage() {
  const navigate = useNavigate();
  const { selectedUser, contrastTopographyResults } = useStore();

  const currentDate = new Date().toISOString().split('T')[0];

  const reportData = {
    eyePosition: {
      status: '正常',
      staticLarge: { horizontal: -2, vertical: 5 },
      staticSmall: { horizontal: -1, vertical: 0 },
      dynamicLarge: { horizontal: -1, vertical: 2 },
      dynamicSmall: { horizontal: -1, vertical: 2 },
    },
    peripheralSuppression: {
      status: '正常',
      seenBlocks: [1, 2, 3, 4],
      leftTemporal: '不闪',
      rightTemporal: '不闪',
      leftNasal: '不闪',
      rightNasal: '不闪',
    },
    centralFovea: {
      status: '异常',
      near: 'E',
      rightEye: 'L',
      leftEye: 'F',
    },
    stereopsis: {
      status: '异常',
      distance80cm: '无',
      distance150cm: '无',
    },
    fusion: {
      status: '异常',
      diverge: 0,
      converge: 0,
    },
  };

  const interpretationData = [
    { category: '眼位', item: '静态', status: '正常', color: 'bg-green-500', description: '双眼知觉眼位正常，没有检测到眼位异常或视功能损害。' },
    { category: '眼位', item: '动态', status: '正常', color: 'bg-green-500', description: '双眼知觉眼位正常，没有检测到眼位异常或视功能损害。' },
    { category: '抑制', item: '周边抑制', status: '正常', color: 'bg-green-500', description: '双眼之间的鼻侧和颞侧视野未检测到异常的抑制现象，视觉信息在双眼之间传递正常。' },
    { category: '抑制', item: '中心凹抑制', status: '轻度缺损', color: 'bg-yellow-500', description: '检测到双眼之间存在轻微的中心凹区域抑制，可能导致细节视力或中央视野融合时出现轻微不协调，但对日常视觉功能影响较小。' },
    { category: '立体视', item: '精细立体视', status: '重度缺损', color: 'bg-red-500', description: '双眼在无单眼线索的条件下，存在严重的精细随机点立体视障碍，可能导致显著的深度感知困难，严重影响日常生活中的立体视知觉，尤其在需要精细立体感知的任务中表现尤为明显。' },
    { category: '融合', item: '融合分开', status: '重度缺损', color: 'bg-red-500', description: '检测到严重的分开功能障碍，患者会频繁感到远视物体无法清晰对焦，严重的双视感、眼睛高度不适、头痛等症状可能会影响日常生活。视觉不协调使得日常活动（如驾驶、远距离注视）变得非常困难，且容易感到视觉疲劳和焦虑。' },
    { category: '融合', item: '融合辐辏', status: '重度缺损', color: 'bg-red-500', description: '检测到严重的辐辏功能障碍，双视、眼睛疲劳、头痛、注视近物时视觉模糊，甚至可能会出现眩晕感。患者可能需要借助额外的视觉矫正（如眼镜或视觉训练）来缓解症状。' },
  ];

  const handleSubmit = () => {
    navigate('/');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleContinue = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-white p-8 print:p-4">
      <button className="fixed top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 bg-[#1DA1A4] text-white rounded-full text-sm hover:bg-[#178e91] transition-colors cursor-pointer z-10">
        <Maximize className="w-4 h-4" />
        全屏
      </button>

      <button className="fixed right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-lg flex items-center justify-center hover:bg-white transition-colors cursor-pointer z-10 shadow-md">
        <Menu className="w-5 h-5 text-gray-600" />
      </button>

      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-[#1DA1A4] flex items-center justify-center">
              <span className="text-white font-bold">奥</span>
            </div>
            <span className="text-[#1DA1A4] font-bold text-lg">奥视视觉</span>
          </div>
          <h1 className="text-xl font-bold text-gray-900">演示脑视知觉功能检查单</h1>
          <div className="text-right text-sm text-gray-600">
            <p>检查时间: {currentDate}</p>
            <p>检查者: <span className="border-b border-gray-400 px-2">___________</span></p>
          </div>
        </div>

        <table className="w-full border-collapse border border-gray-400 mb-4">
          <tbody>
            <tr>
              <td className="border border-gray-400 px-3 py-2 text-center font-medium">姓名</td>
              <td className="border border-gray-400 px-3 py-2">{selectedUser?.name || '沈白露'}</td>
              <td className="border border-gray-400 px-3 py-2 text-center font-medium">性别</td>
              <td className="border border-gray-400 px-3 py-2">{selectedUser?.gender || '女'}</td>
              <td className="border border-gray-400 px-3 py-2 text-center font-medium">年龄</td>
              <td className="border border-gray-400 px-3 py-2">{selectedUser?.age || '7岁'}</td>
              <td className="border border-gray-400 px-3 py-2" colSpan={3}></td>
            </tr>
            <tr>
              <td className="border border-gray-400 px-3 py-2 text-center font-medium">手机号</td>
              <td className="border border-gray-400 px-3 py-2">{selectedUser?.phone || '155****4499'}</td>
              <td className="border border-gray-400 px-3 py-2 text-center font-medium">科室</td>
              <td className="border border-gray-400 px-3 py-2"></td>
              <td className="border border-gray-400 px-3 py-2 text-center font-medium">接诊医生</td>
              <td className="border border-gray-400 px-3 py-2"></td>
              <td className="border border-gray-400 px-3 py-2" colSpan={3}></td>
            </tr>
            <tr>
              <td className="border border-gray-400 px-3 py-2 text-center font-medium">右眼</td>
              <td className="border border-gray-400 px-3 py-2 text-center" rowSpan={2}>裸眼视力</td>
              <td className="border border-gray-400 px-3 py-2 text-center"></td>
              <td className="border border-gray-400 px-3 py-2 text-center" rowSpan={2}>矫正视力</td>
              <td className="border border-gray-400 px-3 py-2 text-center"></td>
              <td className="border border-gray-400 px-3 py-2 text-center" rowSpan={2}>柱镜</td>
              <td className="border border-gray-400 px-3 py-2 text-center"></td>
              <td className="border border-gray-400 px-3 py-2 text-center" rowSpan={2}>轴向</td>
              <td className="border border-gray-400 px-3 py-2 text-center"></td>
            </tr>
            <tr>
              <td className="border border-gray-400 px-3 py-2 text-center font-medium">左眼</td>
              <td className="border border-gray-400 px-3 py-2 text-center"></td>
              <td className="border border-gray-400 px-3 py-2 text-center"></td>
              <td className="border border-gray-400 px-3 py-2 text-center"></td>
              <td className="border border-gray-400 px-3 py-2 text-center"></td>
            </tr>
            <tr>
              <td className="border border-gray-400 px-3 py-2 font-medium" colSpan={9}>病情描述: {selectedUser?.symptom || '测试记录'}</td>
            </tr>
          </tbody>
        </table>

        <table className="w-full border-collapse border border-gray-400 mb-4">
          <thead>
            <tr>
              <td className="border border-gray-400 px-3 py-2 text-center font-bold bg-gray-100">检查名称</td>
              <td className="border border-gray-400 px-3 py-2 text-center font-bold bg-gray-100" colSpan={3}>检查结果</td>
              <td className="border border-gray-400 px-3 py-2 text-center font-bold bg-gray-100">参考值</td>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-yellow-50">
              <td className="border border-gray-400 px-3 py-2 text-center font-medium">眼位</td>
              <td className="border border-gray-400 px-3 py-2 text-center font-medium">知觉眼位</td>
              <td className="border border-gray-400 px-3 py-2 text-center font-medium">
                <span className={`inline-block px-2 py-0.5 rounded text-white text-xs ${reportData.eyePosition.status === '正常' ? 'bg-green-500' : 'bg-red-500'}`}>
                  {reportData.eyePosition.status}
                </span>
              </td>
              <td className="border border-gray-400 px-3 py-2">
                <div className="flex">
                  <div className="w-1/2 border-r border-gray-300 pr-2">
                    静态-大视标:<br/>
                    水平: {reportData.eyePosition.staticLarge.horizontal} 垂直: {reportData.eyePosition.staticLarge.vertical}
                  </div>
                  <div className="w-1/2 pl-2">
                    动态-大视标:<br/>
                    水平: {reportData.eyePosition.dynamicLarge.horizontal} 垂直: {reportData.eyePosition.dynamicLarge.vertical}
                  </div>
                </div>
              </td>
              <td className="border border-gray-400 px-3 py-2">
                参考值:<br/>
                水平≤20<br/>
                垂直≤10
              </td>
            </tr>

            <tr className="bg-green-50">
              <td className="border border-gray-400 px-3 py-2 text-center font-medium" rowSpan={2}>抑制</td>
              <td className="border border-gray-400 px-3 py-2 text-center font-medium">周边</td>
              <td className="border border-gray-400 px-3 py-2 text-center">
                <span className={`inline-block px-2 py-0.5 rounded text-white text-xs ${reportData.peripheralSuppression.status === '正常' ? 'bg-green-500' : 'bg-red-500'}`}>
                  {reportData.peripheralSuppression.status}
                </span>
              </td>
              <td className="border border-gray-400 px-3 py-2">
                <div className="flex">
                  <div className="w-1/2 border-r border-gray-300 pr-2">
                    {reportData.peripheralSuppression.seenBlocks.map((block) => (
                      <span key={block} className="inline-block px-1 bg-gray-200 rounded text-xs mr-1">✓{block}</span>
                    ))}
                  </div>
                  <div className="w-1/2 pl-2">
                    <div className="flex justify-between">
                      <span>左-颞: {reportData.peripheralSuppression.leftTemporal}</span>
                      <span>右-颞: {reportData.peripheralSuppression.rightTemporal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>右-鼻: {reportData.peripheralSuppression.rightNasal}</span>
                      <span>左-鼻: {reportData.peripheralSuppression.leftNasal}</span>
                    </div>
                  </div>
                </div>
              </td>
              <td className="border border-gray-400 px-3 py-2">
                参考值:<br/>看到4个方块(不闪)
              </td>
            </tr>
            <tr className="bg-green-50">
              <td className="border border-gray-400 px-3 py-2 text-center font-medium">中心凹</td>
              <td className="border border-gray-400 px-3 py-2 text-center">
                <span className={`inline-block px-2 py-0.5 rounded text-white text-xs ${reportData.centralFovea.status === '正常' ? 'bg-green-500' : 'bg-red-500'}`}>
                  {reportData.centralFovea.status}
                </span>
              </td>
              <td className={`border border-gray-400 px-3 py-2 ${reportData.centralFovea.status !== '正常' ? 'text-red-500' : ''}`}>
                <div className="flex items-center gap-2">
                  <span>近:</span>
                  <span className="inline-block px-1 bg-gray-200 rounded text-xs">✓{reportData.centralFovea.near}</span>
                  <span className="inline-block px-1 bg-gray-200 rounded text-xs">✓{reportData.centralFovea.rightEye}</span>
                  <span className="inline-block px-1 bg-gray-200 rounded text-xs">✓{reportData.centralFovea.leftEye}</span>
                </div>
              </td>
              <td className="border border-gray-400 px-3 py-2">
                参考值:<br/>看到E
              </td>
            </tr>

            <tr className="bg-blue-50">
              <td className="border border-gray-400 px-3 py-2 text-center font-medium">立体视</td>
              <td className="border border-gray-400 px-3 py-2 text-center font-medium">精细</td>
              <td className="border border-gray-400 px-3 py-2 text-center">
                <span className={`inline-block px-2 py-0.5 rounded text-white text-xs ${reportData.stereopsis.status === '正常' ? 'bg-green-500' : 'bg-red-500'}`}>
                  {reportData.stereopsis.status}
                </span>
              </td>
              <td className={`border border-gray-400 px-3 py-2 ${reportData.stereopsis.status !== '正常' ? 'text-red-500' : ''}`}>
                0.8米: {reportData.stereopsis.distance80cm}
              </td>
              <td className="border border-gray-400 px-3 py-2">
                参考值:<br/>100"
              </td>
            </tr>

            <tr className="bg-purple-50">
              <td className="border border-gray-400 px-3 py-2 text-center font-medium" rowSpan={2}>融合</td>
              <td className="border border-gray-400 px-3 py-2 text-center font-medium">分开</td>
              <td className="border border-gray-400 px-3 py-2 text-center">
                <span className={`inline-block px-2 py-0.5 rounded text-white text-xs ${reportData.fusion.status === '正常' ? 'bg-green-500' : 'bg-red-500'}`}>
                  {reportData.fusion.status}
                </span>
              </td>
              <td className={`border border-gray-400 px-3 py-2 ${reportData.fusion.status !== '正常' ? 'text-red-500' : ''}`}>
                分开: {reportData.fusion.diverge}△
              </td>
              <td className="border border-gray-400 px-3 py-2" rowSpan={2}>
                参考值:<br/>分开≤-2△<br/>辐辏≥+8△
              </td>
            </tr>
            <tr className="bg-purple-50">
              <td className="border border-gray-400 px-3 py-2 text-center font-medium">辐辏</td>
              <td className="border border-gray-400 px-3 py-2 text-center">
                <span className={`inline-block px-2 py-0.5 rounded text-white text-xs ${reportData.fusion.status === '正常' ? 'bg-green-500' : 'bg-red-500'}`}>
                  {reportData.fusion.status}
                </span>
              </td>
              <td className={`border border-gray-400 px-3 py-2 ${reportData.fusion.status !== '正常' ? 'text-red-500' : ''}`}>
                辐辏: {reportData.fusion.converge}△
              </td>
            </tr>

            {/* 对比度地形图结果 */}
            {contrastTopographyResults.length > 0 && (
              <tr className="bg-orange-50">
                <td className="border border-gray-400 px-3 py-2 text-center font-medium">对比度地形图</td>
                <td className="border border-gray-400 px-3 py-2 text-center font-medium">周边平衡</td>
                <td className="border border-gray-400 px-3 py-2 text-center">
                  <span className={`inline-block px-2 py-0.5 rounded text-white text-xs ${contrastTopographyResults.every(r => r.isBalanced) ? 'bg-green-500' : 'bg-yellow-500'}`}>
                    {contrastTopographyResults.every(r => r.isBalanced) ? '正常' : '轻度失衡'}
                  </span>
                </td>
                <td className="border border-gray-400 px-3 py-2">
                  <div className="grid grid-cols-4 gap-1 text-xs">
                    {contrastTopographyResults.map((result, idx) => (
                      <div key={idx} className={`p-1 rounded ${result.isBalanced ? 'bg-green-100' : 'bg-yellow-100'}`}>
                        <div className="font-medium">{result.label}</div>
                        <div>左: {result.leftOpacity.toFixed(1)}%</div>
                        <div>右: {result.rightOpacity.toFixed(1)}%</div>
                      </div>
                    ))}
                  </div>
                </td>
                <td className="border border-gray-400 px-3 py-2">
                  参考值:<br/>P-BIV指数&lt;10
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <table className="w-full border-collapse border border-gray-400 mb-8">
          <thead>
            <tr>
              <td className="border border-gray-400 px-3 py-2 text-center font-bold bg-gray-100" colSpan={4}>检查报告解读</td>
            </tr>
          </thead>
          <tbody>
            {interpretationData.map((item, index) => {
              const prevItem = index > 0 ? interpretationData[index - 1] : null;
              const isCategoryStart = !prevItem || prevItem.category !== item.category;
              let rowSpan = 1;
              if (isCategoryStart) {
                rowSpan = interpretationData.filter(d => d.category === item.category).length;
              }
              return (
                <tr key={index}>
                  {isCategoryStart && (
                    <td className="border border-gray-400 px-3 py-2 text-center font-medium w-20" rowSpan={rowSpan}>{item.category}</td>
                  )}
                  <td className="border border-gray-400 px-3 py-2 text-center font-medium w-24">{item.item}</td>
                  <td className="border border-gray-400 px-3 py-2 text-center w-28">
                    <span className={`inline-block px-3 py-1 rounded text-white text-sm font-medium ${item.color}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="border border-gray-400 px-3 py-2 text-sm text-gray-700">{item.description}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="flex justify-end gap-4">
          <button
            onClick={handleSubmit}
            className="flex items-center gap-2 px-6 py-2 bg-[#1DA1A4] text-white rounded-lg hover:bg-[#178e91] transition-colors cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            提交
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            打印
          </button>
          <button
            onClick={handleContinue}
            className="flex items-center gap-2 px-6 py-2 bg-[#F5A623] text-white rounded-lg hover:bg-[#E09516] transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            继续检查
          </button>
        </div>
      </div>
    </div>
  );
}
