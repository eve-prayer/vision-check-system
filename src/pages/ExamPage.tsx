import { useNavigate } from 'react-router-dom';
import { useStore } from '@/store/useStore';
import { Maximize, Menu } from 'lucide-react';
import PerceptionExam from '@/components/PerceptionExam';
import PeripheralSuppressionExam from '@/components/PeripheralSuppressionExam';
import CentralFoveaSuppressionExam from '@/components/CentralFoveaSuppressionExam';
import StereopsisExam from '@/components/StereopsisExam';
import FusionExam from '@/components/FusionExam';
import ContrastTopographyExam from '@/components/ContrastTopographyExam';

const examInstructions: Record<string, string> = {
  e1: '请佩戴偏振眼镜，双眼与屏幕中心保持0.8m（80cm）距离，用鼠标(或键盘方向键)移动加号（+）至您认为的圆圈正中心位置，并点击鼠标左键（或空格键）确定。',
  e2: '请佩戴偏振眼镜，双眼注视屏幕中心的注视点，保持头部稳定，观察目标是否出现晃动或漂移现象。',
  e3: '请佩戴偏振眼镜，观察屏幕上的图案是否有扭曲、变形或波浪状变化，如有请在对应位置点击标记。',
  e4: '请佩戴偏振眼镜，观察屏幕周边区域的对比度变化，通过按键调整直至两侧视觉感知一致。',
  e5: '请佩戴偏振眼镜，注视屏幕中心点，观察中心凹区域是否有抑制现象，通过按键进行反馈。',
  e6: '请佩戴偏振眼镜，在噪声背景中识别目标信号，通过按键反馈识别结果。',
  e7: '请佩戴偏振眼镜，观察水平方向的对比度条纹，通过按键调整至两侧感知一致。',
  e8: '请佩戴偏振眼镜，观察立体视标，通过按键反馈立体视觉的精细程度。',
  e9: '请佩戴偏振眼镜，观察条栅立体视标，通过按键反馈立体视觉的感知情况。',
  e10: '请佩戴偏振眼镜，观察动态变化的立体视标，通过按键反馈动态立体视觉的感知情况。',
  e11: '请佩戴偏振眼镜，观察大范围的立体视标，通过按键反馈大范围立体视觉的感知情况。',
  e12: '请佩戴偏振眼镜，观察融合视标，通过按键反馈双眼融合的情况。',
  e13: '请佩戴偏振眼镜，注视屏幕中心，观察闪烁的圆形区域，通过按键反馈识别结果。',
};

const examTitles: Record<string, string> = {
  e1: '静态知觉眼位检查',
  e2: '注视不稳检查',
  e3: '扭曲图检查',
  e4: '周边抑制和去抑制对比度值检查',
  e5: '中心凹抑制检查',
  e6: '信噪比抑制检查',
  e7: '水平对比度抑制检查',
  e8: '精细立体视检查',
  e9: '条栅立体视检查',
  e10: '动态立体视检查',
  e11: '大范围立体视检查',
  e12: '融合检查',
  e13: '对比度地形图检查',
};

export default function ExamPage() {
  const navigate = useNavigate();
  const { examQueue, currentExamIndex, examItems, nextExam } = useStore();

  const currentExamId = examQueue[currentExamIndex];
  const currentExam = examItems.find((e) => e.id === currentExamId);
  const totalCount = examQueue.length;
  const currentCount = currentExamIndex + 1;

  const handleCompletePerception = () => {
    if (currentExamIndex < totalCount - 1) {
      nextExam();
    } else {
      navigate('/report');
    }
  };

  const handleStart = () => {
    if (currentExamIndex < totalCount - 1) {
      nextExam();
    } else {
      navigate('/report');
    }
  };

  if (!currentExam || totalCount === 0) {
    return (
      <div className="h-screen bg-gray-500 flex items-center justify-center">
        <div className="bg-white rounded-xl p-8 text-center">
          <p className="text-gray-600 mb-4">未选择检查项目</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-2 bg-[#1DA1A4] text-white rounded-lg hover:bg-[#178e91] cursor-pointer"
          >
            返回首页
          </button>
        </div>
      </div>
    );
  }

  if (currentExamId === 'e1') {
    return <PerceptionExam onComplete={handleCompletePerception} />;
  }

  if (currentExamId === 'e4') {
    return <PeripheralSuppressionExam onComplete={handleCompletePerception} />;
  }

  if (currentExamId === 'e5') {
    return <CentralFoveaSuppressionExam onComplete={handleCompletePerception} />;
  }

  if (currentExamId === 'e8') {
    return <StereopsisExam onComplete={handleCompletePerception} />;
  }

  if (currentExamId === 'e12') {
    return <FusionExam onComplete={handleCompletePerception} />;
  }

  if (currentExamId === 'e13') {
    return <ContrastTopographyExam onComplete={handleCompletePerception} />;
  }

  return (
    <div className="h-screen bg-gray-500 flex items-center justify-center relative">
      <button className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 bg-white/80 rounded-full text-sm text-gray-600 hover:bg-white transition-colors cursor-pointer">
        <Maximize className="w-4 h-4" />
        全屏
      </button>

      <button className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-lg flex items-center justify-center hover:bg-white transition-colors cursor-pointer">
        <Menu className="w-5 h-5 text-gray-600" />
      </button>

      <div className="bg-white rounded-2xl shadow-xl p-10 w-[520px] text-center">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          {examTitles[currentExam.id] || currentExam.name}
        </h2>

        <div className="text-sm text-gray-500 mb-4">
          <span className="text-[#1DA1A4] font-bold">{currentCount}</span>
          <span> / {totalCount}</span>
        </div>

        <div className="flex items-center justify-center gap-1.5 mb-8">
          {Array.from({ length: totalCount }).map((_, i) => (
            <div
              key={i}
              className={`h-1 rounded-full transition-all ${
                i === currentExamIndex
                  ? 'w-5 bg-[#1DA1A4]'
                  : i < currentExamIndex
                  ? 'w-5 bg-[#1DA1A4]/40'
                  : 'w-5 bg-gray-200'
              }`}
            />
          ))}
        </div>

        <p className="text-sm text-gray-500 leading-relaxed mb-10 px-4">
          {examInstructions[currentExam.id] || '请按照操作说明完成检查。'}
        </p>

        <button
          onClick={handleStart}
          className="px-10 py-2.5 bg-[#F5A623] text-white font-medium rounded-lg hover:bg-[#E09516] transition-colors shadow-md cursor-pointer"
        >
          {currentExamIndex < totalCount - 1 ? '开始检查' : '完成检查'}
        </button>
      </div>
    </div>
  );
}
