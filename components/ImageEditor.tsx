
import React, { useState, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Upload, Wand2, Download, X, Loader2, Image as ImageIcon } from 'lucide-react';

export const ImageEditor: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setResultImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!selectedImage || !prompt) return;

    setIsProcessing(true);
    setError(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const base64Data = selectedImage.split(',')[1];
      const mimeType = selectedImage.split(';')[0].split(':')[1];

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: mimeType,
              },
            },
            {
              text: `Perform the following edit on this image: ${prompt}. Return the modified image.`,
            },
          ],
        },
      });

      let foundImage = false;
      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            setResultImage(`data:${part.inlineData.mimeType};base64,${part.inlineData.data}`);
            foundImage = true;
            break;
          }
        }
      }

      if (!foundImage) {
        throw new Error("لم نتمكن من معالجة الصورة. حاول مرة أخرى بوصف مختلف.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "حدث خطأ أثناء معالجة الصورة.");
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadResult = () => {
    if (!resultImage) return;
    const link = document.createElement('a');
    link.href = resultImage;
    link.download = 'cveeez-edited-photo.png';
    link.click();
  };

  return (
    <div className="glass rounded-[2rem] p-8 border border-white/10 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Controls Section */}
        <div className="flex-1 space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold">معمل تحسين الصور الذكي</h3>
            <p className="text-slate-400 text-sm">اجعل صورتك الشخصية أكثر احترافية بضغطة زر. اطلب أي تعديل وسيقوم الذكاء الاصطناعي بالباقي.</p>
          </div>

          <div 
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center gap-4 cursor-pointer transition-all ${
              selectedImage ? 'border-blue-500/50 bg-blue-500/5' : 'border-slate-700 hover:border-slate-500'
            }`}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleFileChange} 
            />
            {selectedImage ? (
              <div className="relative group">
                <img src={selectedImage} alt="Preview" className="w-32 h-32 object-cover rounded-xl shadow-lg" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center rounded-xl transition-all">
                  <span className="text-xs font-bold">تغيير الصورة</span>
                </div>
              </div>
            ) : (
              <>
                <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center">
                  <Upload className="text-blue-400" />
                </div>
                <div className="text-center">
                  <p className="font-bold">اضغط لرفع الصورة</p>
                  <p className="text-xs text-slate-500">أو اسحب الصورة هنا</p>
                </div>
              </>
            )}
          </div>

          <div className="space-y-4">
            <label className="text-sm font-bold block text-slate-300">ما التعديل الذي تريده؟</label>
            <textarea
              placeholder="مثال: اجعل الخلفية بيضاء، أضف فلاتر احترافية، قم بإزالة الشخص في الخلفية..."
              className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-4 text-sm focus:outline-none focus:border-blue-500 transition-all min-h-[100px]"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            
            <div className="flex flex-wrap gap-2">
              {['خلفية احترافية', 'تحسين الإضاءة', 'أبيض وأسود', 'إزالة الشوائب'].map((tag) => (
                <button 
                  key={tag}
                  onClick={() => setPrompt(tag)}
                  className="px-3 py-1.5 rounded-full bg-slate-800 text-[10px] font-bold hover:bg-slate-700 transition-all border border-white/5"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleEdit}
            disabled={!selectedImage || !prompt || isProcessing}
            className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl ${
              isProcessing || !selectedImage || !prompt
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 shadow-blue-500/20'
            }`}
          >
            {isProcessing ? (
              <>
                <Loader2 className="animate-spin w-5 h-5" />
                جاري المعالجة...
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5" />
                تطبيق السحر
              </>
            )}
          </button>

          {error && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2">
              <X size={14} />
              {error}
            </div>
          )}
        </div>

        {/* Preview Section */}
        <div className="flex-1 flex flex-col items-center justify-center bg-black/20 rounded-2xl min-h-[300px] border border-white/5 relative group">
          {resultImage ? (
            <div className="p-4 space-y-4 w-full">
              <img src={resultImage} alt="Result" className="w-full h-auto rounded-xl shadow-2xl" />
              <button 
                onClick={downloadResult}
                className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 transition-all font-bold text-sm flex items-center justify-center gap-2"
              >
                <Download size={16} />
                تحميل الصورة المعدلة
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4 text-slate-600">
              <ImageIcon size={64} className="opacity-20" />
              <p className="text-sm font-medium">النتيجة ستظهر هنا</p>
            </div>
          )}
          
          {isProcessing && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center gap-4 z-20">
              <div className="relative">
                <Loader2 className="animate-spin w-12 h-12 text-blue-500" />
                <Wand2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 text-blue-300" />
              </div>
              <p className="text-blue-400 font-bold animate-pulse">ذكاؤنا الاصطناعي يعمل الآن...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
