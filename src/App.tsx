import { useState } from 'react'
import { Phone, MapPin, Clock, Truck, Wrench, Shield, Star, MessageCircle, Menu, X } from 'lucide-react'
import './App.css'

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileMenuOpen(false)
  }

  const callNow = () => {
    window.location.href = 'tel:+971507245242'
  }

  const whatsappNow = () => {
    window.location.href = 'https://wa.me/971507245242'
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 to-blue-700 text-white sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <Truck className="w-8 h-8 text-blue-700" />
              </div>
              <div>
                <h1 className="text-xl font-bold">ريكفري ونش</h1>
                <p className="text-sm text-blue-200">دبي - الإمارات</p>
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-6">
              <button onClick={() => scrollToSection('home')} className="hover:text-blue-200 transition">الرئيسية</button>
              <button onClick={() => scrollToSection('services')} className="hover:text-blue-200 transition">خدماتنا</button>
              <button onClick={() => scrollToSection('about')} className="hover:text-blue-200 transition">من نحن</button>
              <button onClick={() => scrollToSection('contact')} className="hover:text-blue-200 transition">تواصل معنا</button>
            </nav>

            <button onClick={callNow} className="hidden md:flex items-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-gray-900 px-4 py-2 rounded-full font-semibold transition">
              <Phone className="w-4 h-4" />
              اتصل الآن
            </button>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <nav className="md:hidden pt-4 pb-2 flex flex-col gap-3">
              <button onClick={() => scrollToSection('home')} className="text-left hover:text-blue-200 transition py-2">الرئيسية</button>
              <button onClick={() => scrollToSection('services')} className="text-left hover:text-blue-200 transition py-2">خدماتنا</button>
              <button onClick={() => scrollToSection('about')} className="text-left hover:text-blue-200 transition py-2">من نحن</button>
              <button onClick={() => scrollToSection('contact')} className="text-left hover:text-blue-200 transition py-2">تواصل معنا</button>
              <button onClick={callNow} className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-gray-900 px-4 py-2 rounded-full font-semibold transition w-fit">
                <Phone className="w-4 h-4" />
                اتصل الآن
              </button>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-br from-blue-800 via-blue-700 to-blue-900 text-white py-20 lg:py-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
          }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-yellow-500/20 border border-yellow-500/30 rounded-full px-4 py-2 mb-6">
              <Clock className="w-4 h-4 text-yellow-400" />
              <span className="text-sm">متاحون 24/7</span>
            </div>

            <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              ونش ريكفري في دبي
              <span className="block text-yellow-400">خدمة سريعة على مدار الساعة</span>
            </h2>

            <p className="text-xl text-blue-200 mb-8 max-w-2xl mx-auto">
              نقدم خدمات Recovery و Winch في دبي بحرفية عالية. سرعة في الاستجابة، أسعار منافسة، خدمة متميزة على مدار الساعة.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button onClick={callNow} className="flex items-center gap-3 bg-yellow-500 hover:bg-yellow-400 text-gray-900 px-8 py-4 rounded-full font-bold text-lg transition shadow-lg">
                <Phone className="w-5 h-5" />
                اتصل: 0507245242
              </button>
              <button onClick={whatsappNow} className="flex items-center gap-3 bg-green-500 hover:bg-green-400 text-white px-8 py-4 rounded-full font-bold text-lg transition shadow-lg">
                <MessageCircle className="w-5 h-5" />
                واتساب الآن
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">خدمة سريعة</h3>
              <p className="text-gray-600">نصل إليك أينما كنت في دبي خلال دقائق</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">24/7</h3>
              <p className="text-gray-600">متاحون على مدار الساعة في جميع الأيام</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">ضمان الجودة</h3>
              <p className="text-gray-600">خدمة احترافية بأعلى معايير الجودة</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">خدماتنا</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              نقدم مجموعة متكاملة من خدمات Recovery و Winch لتلبية جميع احتياجاتكم
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition">
              <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Truck className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">ريكفري السيارات</h3>
              <p className="text-gray-600 mb-4">خدمة سحب ورفع السيارات المتعطلة أو المحاصرة بطرق احترافية وآمنة.</p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• سحب سيارات الدفع الرباعي</li>
                <li>• رفع السيارات من الحفر</li>
                <li>• نقل السيارات المعطلة</li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition">
              <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Wrench className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">ونش طرق</h3>
              <p className="text-gray-600 mb-4">خدمة ونش على الطريق لمساعدتك في أي مشكلة طوارئ.</p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• تغيير الإطارات</li>
                <li>• تشغيل البطارية</li>
                <li>• تسليم الوقود</li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition">
              <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">حماية البضائع</h3>
              <p className="text-gray-600 mb-4">نقل آمن للبضائع والمعدات الثقيلة بأعلى معايير السلامة.</p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• نقل المعدات الثقيلة</li>
                <li>• حماية البضائع</li>
                <li>• تأمين الشحنات</li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition">
              <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Truck className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">ونش خاص</h3>
              <p className="text-gray-600 mb-4">ونش مجهز لجميع أنواع المركبات بمعدات حديثة ومتطورة.</p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• ونش حديث</li>
                <li>• معدات متطورة</li>
                <li>• فنيون محترفون</li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition">
              <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Clock className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">خدمة طوارئ</h3>
              <p className="text-gray-600 mb-4">استجابة سريعة لحالات الطوارئ على مدار الساعة.</p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• وصول خلال 15 دقيقة</li>
                <li>• متاح 24/7</li>
                <li>• أسعار منافسة</li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition">
              <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Star className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">خدمة VIP</h3>
              <p className="text-gray-600 mb-4">خدمة مميزة للعملاء المميزين مع ضمان الجودة العالية.</p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• أولوية الاستجابة</li>
                <li>• خدمة مخصصة</li>
                <li>• متابعة مستمرة</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 bg-gradient-to-br from-blue-700 to-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">من نحن</h2>
              <p className="text-xl text-blue-200 mb-6">
                نحن شركة ريكفري ونش متخصصة في تقديم خدمات السحب والرفع في دبي والإمارات. نسعى لتقديم أفضل خدمة لعملائنا الكرام.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Star className="w-5 h-5 text-gray-900" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">خبرة طويلة</h4>
                    <p className="text-blue-200">سنوات من الخبرة في مجال Recovery و Winch</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Truck className="w-5 h-5 text-gray-900" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">معدات حديثة</h4>
                    <p className="text-blue-200">أحدث معدات ونش Recovery للتعامل مع جميع الحالات</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5 text-gray-900" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">ضمان السلامة</h4>
                    <p className="text-blue-200">سلامتك هي أولويتنا القصوى في جميع العمليات</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white/10 rounded-2xl p-8 backdrop-blur">
              <h3 className="text-2xl font-bold mb-6">لماذا تختارنا؟</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-white/10 rounded-xl">
                  <div className="text-3xl font-bold text-yellow-400 mb-1">24/7</div>
                  <div className="text-sm text-blue-200">خدمة متواصلة</div>
                </div>
                <div className="text-center p-4 bg-white/10 rounded-xl">
                  <div className="text-3xl font-bold text-yellow-400 mb-1">15+</div>
                  <div className="text-sm text-blue-200">دقيقة للاستجابة</div>
                </div>
                <div className="text-center p-4 bg-white/10 rounded-xl">
                  <div className="text-3xl font-bold text-yellow-400 mb-1">100%</div>
                  <div className="text-sm text-blue-200">رضا العملاء</div>
                </div>
                <div className="text-center p-4 bg-white/10 rounded-xl">
                  <div className="text-3xl font-bold text-yellow-400 mb-1">فني</div>
                  <div className="text-sm text-blue-200">محترفون</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">آراء العملاء</h2>
            <p className="text-gray-600 text-lg">ماذا يقول عملاؤنا عن خدماتنا</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 mb-4">
                "خدمة ممتازة وسريعة. وصلوا خلال 10 دقائق ونجوا سيارتي من الحفرة. شكراً جزيلاً!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">أ</div>
                <div>
                  <div className="font-bold text-gray-900">أحمد محمد</div>
                  <div className="text-sm text-gray-500">دبي</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 mb-4">
                "افضل خدمة ونش في دبي. professionalism عالي وسعر مناسب جداً. أنصح الجميع."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">س</div>
                <div>
                  <div className="font-bold text-gray-900">سارة علي</div>
                  <div className="text-sm text-gray-500">أبوظبي</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 mb-4">
                "خدمة ممتازة ورائعة. تعامل راقي واحترافية عالية. شكراً على المساعدة."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">م</div>
                <div>
                  <div className="font-bold text-gray-900">محمد خالد</div>
                  <div className="text-sm text-gray-500">الشارقة</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">تواصل معنا</h2>
            <p className="text-gray-600 text-lg">نحن هنا لمساعدتك على مدار الساعة</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-blue-700 to-blue-900 rounded-2xl p-8 text-white">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold mb-6">معلومات التواصل</h3>

                  <div className="space-y-6">
                    <button onClick={callNow} className="flex items-center gap-4 w-full p-4 bg-white/10 rounded-xl hover:bg-white/20 transition text-left">
                      <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                        <Phone className="w-6 h-6 text-gray-900" />
                      </div>
                      <div>
                        <div className="text-sm text-blue-200">اتصل بنا</div>
                        <div className="text-xl font-bold">0507245242</div>
                      </div>
                    </button>

                    <button onClick={whatsappNow} className="flex items-center gap-4 w-full p-4 bg-white/10 rounded-xl hover:bg-white/20 transition text-left">
                      <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                        <MessageCircle className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-sm text-blue-200">واتساب</div>
                        <div className="text-xl font-bold">0507245242</div>
                      </div>
                    </button>

                    <div className="flex items-center gap-4 p-4 bg-white/10 rounded-xl">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-sm text-blue-200">الموقع</div>
                        <div className="text-lg font-bold">دبي، الإمارات العربية المتحدة</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-white/10 rounded-xl">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                        <Clock className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-sm text-blue-200">ساعات العمل</div>
                        <div className="text-lg font-bold">24 ساعة / 7 أيام</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-center items-center text-center">
                  <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mb-6">
                    <Truck className="w-16 h-16 text-blue-700" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">ريكفري ونش دبي</h3>
                  <p className="text-blue-200 mb-6">خدمة احترافية على مدار الساعة</p>
                  <div className="flex gap-3">
                    <button onClick={callNow} className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-gray-900 px-6 py-3 rounded-full font-bold transition">
                      <Phone className="w-4 h-4" />
                      اتصل الآن
                    </button>
                    <button onClick={whatsappNow} className="flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white px-6 py-3 rounded-full font-bold transition">
                      <MessageCircle className="w-4 h-4" />
                      واتساب
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <Truck className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">ريكفري ونش</h3>
                  <p className="text-sm text-gray-400">دبي - الإمارات</p>
                </div>
              </div>
              <p className="text-gray-400">
                نقدم أفضل خدمات Recovery و Winch في دبي بحرفية عالية وبأسعار منافسة.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <div className="space-y-2">
                <button onClick={() => scrollToSection('home')} className="block text-gray-400 hover:text-white transition">الرئيسية</button>
                <button onClick={() => scrollToSection('services')} className="block text-gray-400 hover:text-white transition">خدماتنا</button>
                <button onClick={() => scrollToSection('about')} className="block text-gray-400 hover:text-white transition">من نحن</button>
                <button onClick={() => scrollToSection('contact')} className="block text-gray-400 hover:text-white transition">تواصل معنا</button>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-4">تواصل معنا</h4>
              <div className="space-y-2 text-gray-400">
                <p>هاتف: 0507245242</p>
                <p>+971 50 724 5242</p>
                <p>دبي، الإمارات</p>
              </div>
              <div className="flex gap-3 mt-4">
                <button onClick={callNow} className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-500 transition">
                  <Phone className="w-5 h-5" />
                </button>
                <button onClick={whatsappNow} className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center hover:bg-green-400 transition">
                  <MessageCircle className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 ريكفري ونش دبي. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>

      {/* Floating Buttons */}
      <div className="fixed bottom-6 left-6 flex flex-col gap-3 z-50">
        <button onClick={whatsappNow} className="w-14 h-14 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center shadow-lg transition">
          <MessageCircle className="w-7 h-7 text-white" />
        </button>
        <button onClick={callNow} className="w-14 h-14 bg-blue-600 hover:bg-blue-500 rounded-full flex items-center justify-center shadow-lg transition">
          <Phone className="w-7 h-7 text-white" />
        </button>
      </div>
    </div>
  )
}

export default App