// Finrota Partner Hub - Initial seed data
// Everything persists in localStorage under 'finrota_ph_v1'

window.SEED_DATA = {
  version: 1,
  users: [
    // Finrota internal users (admin)
    { id: 'u-fr-1', email: 'admin@finrota.com', password: 'finrota123', name: 'Ayşe Demir', role: 'finrota', title: 'Partner Success Manager', avatar: 'AD' },
    { id: 'u-fr-2', email: 'sales@finrota.com', password: 'finrota123', name: 'Mert Kaya', role: 'finrota', title: 'Sales Director', avatar: 'MK' },
    // Partner users
    { id: 'u-p-1', email: 'ali@logosoft.com.tr', password: 'partner123', name: 'Ali Yılmaz', role: 'partner', partnerId: 'p-1', title: 'Satış Direktörü', avatar: 'AY' },
    { id: 'u-p-2', email: 'selin@netfin.com.tr', password: 'partner123', name: 'Selin Arslan', role: 'partner', partnerId: 'p-2', title: 'İş Geliştirme', avatar: 'SA' },
    { id: 'u-p-3', email: 'can@erpplus.com.tr', password: 'partner123', name: 'Can Öztürk', role: 'partner', partnerId: 'p-3', title: 'Kurucu Ortak', avatar: 'CÖ' },
  ],

  partners: [
    {
      id: 'p-1',
      name: 'LogoSoft Entegratör',
      type: 'integrator', // integrator | reseller
      tier: 'gold', // gold | silver | bronze
      logo: 'LS',
      logoColor: '#2563EB',
      contactName: 'Ali Yılmaz',
      contactEmail: 'ali@logosoft.com.tr',
      contactPhone: '+90 212 555 0101',
      website: 'logosoft.com.tr',
      city: 'İstanbul',
      joinedAt: '2024-03-15',
      commissionRate: 20, // %
      certifications: ['Netekstre Certified', 'Netahsilat Certified'],
      notes: 'ERP entegrasyonu konusunda güçlü. Logo Tiger & Netsis odaklı.'
    },
    {
      id: 'p-2',
      name: 'NetFin Danışmanlık',
      type: 'reseller',
      tier: 'silver',
      logo: 'NF',
      logoColor: '#7C3AED',
      contactName: 'Selin Arslan',
      contactEmail: 'selin@netfin.com.tr',
      contactPhone: '+90 216 555 0202',
      website: 'netfin.com.tr',
      city: 'İstanbul',
      joinedAt: '2024-08-22',
      commissionRate: 15,
      certifications: ['PosRapor Certified'],
      notes: 'Finansal danışmanlık ağırlıklı. Orta ölçekli müşteri portföyü.'
    },
    {
      id: 'p-3',
      name: 'ERP Plus Systems',
      type: 'integrator',
      tier: 'gold',
      logo: 'EP',
      logoColor: '#059669',
      contactName: 'Can Öztürk',
      contactEmail: 'can@erpplus.com.tr',
      contactPhone: '+90 312 555 0303',
      website: 'erpplus.com.tr',
      city: 'Ankara',
      joinedAt: '2023-11-10',
      commissionRate: 22,
      certifications: ['Netekstre Certified', 'Netahsilat Certified', 'PosRapor Certified'],
      notes: 'Ankara bölgesinde en aktif partnerlerimizden.'
    },
  ],

  products: [
    { id: 'prod-1', code: 'netekstre', name: 'Netekstre', desc: 'Açık bankacılık — tüm banka hesaplarını tek panelde birleştirir', color: '#F26A21' },
    { id: 'prod-2', code: 'netahsilat', name: 'Netahsilat', desc: 'Tahsilat yönetimi — sanal POS, link ile ödeme, DBS', color: '#7C3AED' },
    { id: 'prod-3', code: 'posrapor', name: 'PosRapor', desc: 'POS mutabakatı — işlem & komisyon analizi', color: '#0891B2' },
  ],

  opportunities: [
    {
      id: 'opp-1',
      partnerId: 'p-1',
      companyName: 'Arkas Holding',
      contactName: 'Murat Şahin',
      contactEmail: 'murat.sahin@arkas.com.tr',
      contactPhone: '+90 232 477 3000',
      sector: 'Lojistik',
      companySize: '500-1000',
      estimatedValue: 480000,
      products: ['netekstre', 'posrapor'],
      description: 'Grup şirketlerinde dağınık banka hesap yönetimi sorunu. ERP entegrasyonu gerekli.',
      expectedCloseDate: '2026-06-15',
      currentSolution: 'Excel + manuel süreç',
      stage: 'negotiation',
      createdAt: '2026-02-12',
      updatedAt: '2026-04-18',
      activities: [
        { type: 'note', by: 'u-fr-1', at: '2026-04-18', text: 'Teknik demo pozitif geçti. Hukuk onayı bekleniyor.' },
        { type: 'stage', by: 'u-fr-1', at: '2026-04-10', text: 'Teklif → Müzakere' },
        { type: 'note', by: 'u-p-1', at: '2026-03-28', text: 'Teklif gönderildi. 3 yıllık sözleşme.' },
      ]
    },
    {
      id: 'opp-2',
      partnerId: 'p-1',
      companyName: 'Borusan Mannesmann',
      contactName: 'Emre Akın',
      contactEmail: 'emre.akin@borusan.com',
      contactPhone: '+90 212 393 5000',
      sector: 'Sanayi',
      companySize: '1000+',
      estimatedValue: 720000,
      products: ['netekstre', 'netahsilat'],
      description: 'Tedarikçi tahsilat süreçlerinin dijitalleşmesi talebi.',
      expectedCloseDate: '2026-07-30',
      currentSolution: 'SAP + manuel banka entegrasyonu',
      stage: 'proposal',
      createdAt: '2026-03-01',
      updatedAt: '2026-04-20',
      activities: [
        { type: 'stage', by: 'u-p-1', at: '2026-04-20', text: 'Qualified → Teklif' },
        { type: 'note', by: 'u-p-1', at: '2026-04-20', text: 'RFP dokümanı alındı, teklif hazırlanıyor.' },
      ]
    },
    {
      id: 'opp-3',
      partnerId: 'p-2',
      companyName: 'Mavi Giyim',
      contactName: 'Deniz Koç',
      contactEmail: 'd.koc@mavi.com',
      contactPhone: '+90 212 414 4500',
      sector: 'Perakende',
      companySize: '1000+',
      estimatedValue: 350000,
      products: ['posrapor'],
      description: 'Mağaza zinciri POS mutabakat süreci otomasyonu.',
      expectedCloseDate: '2026-05-30',
      currentSolution: 'İç geliştirilmiş Excel makro',
      stage: 'qualified',
      createdAt: '2026-03-20',
      updatedAt: '2026-04-15',
      activities: [
        { type: 'note', by: 'u-p-2', at: '2026-04-15', text: 'Finans direktörü ile toplantı yapıldı, ihtiyaç netleşti.' },
      ]
    },
    {
      id: 'opp-4',
      partnerId: 'p-2',
      companyName: 'Koton Mağazacılık',
      contactName: 'Berk Yıldız',
      contactEmail: 'b.yildiz@koton.com',
      contactPhone: '+90 212 474 5000',
      sector: 'Perakende',
      companySize: '500-1000',
      estimatedValue: 280000,
      products: ['netahsilat', 'posrapor'],
      description: 'Bayi tahsilat süreçleri + POS raporlama ihtiyacı.',
      expectedCloseDate: '2026-08-15',
      currentSolution: 'Yok',
      stage: 'lead',
      createdAt: '2026-04-10',
      updatedAt: '2026-04-10',
      activities: []
    },
    {
      id: 'opp-5',
      partnerId: 'p-3',
      companyName: 'Eti Gıda',
      contactName: 'Fatma Güven',
      contactEmail: 'f.guven@eti.com.tr',
      contactPhone: '+90 222 228 1400',
      sector: 'Üretim',
      companySize: '1000+',
      estimatedValue: 950000,
      products: ['netekstre', 'netahsilat', 'posrapor'],
      description: 'Grup geneli finansal dönüşüm projesi. 3 ürün birden.',
      expectedCloseDate: '2026-03-20',
      currentSolution: 'SAP + Logo',
      stage: 'won',
      createdAt: '2025-12-05',
      updatedAt: '2026-03-20',
      wonAt: '2026-03-20',
      activities: [
        { type: 'won', by: 'u-fr-1', at: '2026-03-20', text: 'Sözleşme imzalandı! 🎉' },
      ]
    },
    {
      id: 'opp-6',
      partnerId: 'p-3',
      companyName: 'Ülker Bisküvi',
      contactName: 'Kerem Aslan',
      contactEmail: 'k.aslan@ulker.com.tr',
      contactPhone: '+90 216 524 2525',
      sector: 'Üretim',
      companySize: '1000+',
      estimatedValue: 620000,
      products: ['netekstre'],
      description: 'Çok bankalı nakit yönetimi konsolidasyonu.',
      expectedCloseDate: '2026-05-10',
      currentSolution: 'Banka portalları + Excel',
      stage: 'negotiation',
      createdAt: '2026-01-18',
      updatedAt: '2026-04-22',
      activities: [
        { type: 'note', by: 'u-fr-2', at: '2026-04-22', text: 'Final sözleşme revizyonu. Bu hafta kapanması bekleniyor.' },
      ]
    },
    {
      id: 'opp-7',
      partnerId: 'p-1',
      companyName: 'Yapı Kredi Leasing',
      contactName: 'Tuğçe Demir',
      contactEmail: 't.demir@ykleasing.com',
      contactPhone: '+90 212 339 7000',
      sector: 'Finans',
      companySize: '500-1000',
      estimatedValue: 410000,
      products: ['netekstre'],
      description: 'Leasing tahsilat + nakit pozisyon takibi.',
      expectedCloseDate: '2025-11-30',
      currentSolution: 'Inhouse',
      stage: 'lost',
      createdAt: '2025-08-12',
      updatedAt: '2025-11-30',
      lostReason: 'İç geliştirme kararı alındı.',
      activities: []
    },
  ],

  customers: [
    // Signed customers (closed deals)
    { id: 'c-1', partnerId: 'p-3', companyName: 'Eti Gıda', products: ['netekstre','netahsilat','posrapor'], signedAt: '2026-03-20', contractValue: 950000, mrr: 79000, status: 'active', contactName: 'Fatma Güven' },
    { id: 'c-2', partnerId: 'p-1', companyName: 'Migros Ticaret', products: ['netekstre','posrapor'], signedAt: '2025-09-14', contractValue: 680000, mrr: 56000, status: 'active', contactName: 'Hakan Yılmaz' },
    { id: 'c-3', partnerId: 'p-1', companyName: 'Şişecam', products: ['netekstre'], signedAt: '2025-06-22', contractValue: 420000, mrr: 35000, status: 'active', contactName: 'Pınar Koç' },
    { id: 'c-4', partnerId: 'p-2', companyName: 'Hepsiburada', products: ['netahsilat'], signedAt: '2025-11-05', contractValue: 320000, mrr: 26000, status: 'active', contactName: 'Burak Öz' },
    { id: 'c-5', partnerId: 'p-3', companyName: 'Torku Konya Şeker', products: ['netekstre','netahsilat'], signedAt: '2024-12-18', contractValue: 540000, mrr: 45000, status: 'active', contactName: 'Ayça Er' },
  ],

  commissions: [
    // Earned commissions
    { id: 'com-1', partnerId: 'p-3', opportunityId: 'opp-5', customerId: 'c-1', period: '2026-Q1', amount: 209000, status: 'paid', paidAt: '2026-04-05', description: 'Eti Gıda - İlk yıl komisyonu (%22)' },
    { id: 'com-2', partnerId: 'p-1', customerId: 'c-2', period: '2026-Q1', amount: 33600, status: 'paid', paidAt: '2026-04-05', description: 'Migros - Q1 komisyon' },
    { id: 'com-3', partnerId: 'p-1', customerId: 'c-3', period: '2026-Q1', amount: 21000, status: 'paid', paidAt: '2026-04-05', description: 'Şişecam - Q1 komisyon' },
    { id: 'com-4', partnerId: 'p-2', customerId: 'c-4', period: '2026-Q1', amount: 11700, status: 'paid', paidAt: '2026-04-05', description: 'Hepsiburada - Q1 komisyon' },
    { id: 'com-5', partnerId: 'p-3', customerId: 'c-5', period: '2026-Q1', amount: 29700, status: 'paid', paidAt: '2026-04-05', description: 'Torku - Q1 komisyon' },
    // Pending
    { id: 'com-6', partnerId: 'p-1', customerId: 'c-2', period: '2026-Q2', amount: 33600, status: 'pending', description: 'Migros - Q2 komisyon (onay bekliyor)' },
    { id: 'com-7', partnerId: 'p-3', customerId: 'c-1', period: '2026-Q2', amount: 47400, status: 'pending', description: 'Eti Gıda - Q2 komisyon (onay bekliyor)' },
    { id: 'com-8', partnerId: 'p-1', customerId: 'c-3', period: '2026-Q2', amount: 21000, status: 'approved', description: 'Şişecam - Q2 komisyon (ödemeye hazır)' },
  ],

  trainings: [
    { id: 't-1', title: 'Finrota Partner Onboarding', titleEn: 'Finrota Partner Onboarding', type: 'video', duration: '45 dk', category: 'onboarding', level: 'başlangıç', thumb: '🎓', description: 'Partner ekosistemine giriş, satış süreci, komisyon modeli.', required: true },
    { id: 't-2', title: 'Netekstre Ürün Eğitimi', titleEn: 'Netekstre Product Training', type: 'video', duration: '1s 20dk', category: 'product', level: 'orta', thumb: '🏦', description: 'Açık bankacılık, banka entegrasyonları, ERP aktarımı.', required: true },
    { id: 't-3', title: 'Netahsilat Demo & Use Cases', type: 'video', duration: '55 dk', category: 'product', level: 'orta', thumb: '💳', description: 'Tahsilat yöntemleri, sanal POS, DBS yapılandırması.', required: false },
    { id: 't-4', title: 'PosRapor Mutabakat Senaryoları', type: 'video', duration: '40 dk', category: 'product', level: 'ileri', thumb: '📊', description: 'POS mutabakat akışı, komisyon analizi.', required: false },
    { id: 't-5', title: 'Satış Playbook 2026', type: 'pdf', duration: '32 sayfa', category: 'sales', level: 'başlangıç', thumb: '📘', description: 'Discovery, demo, teklif ve itiraz karşılama rehberi.', required: true },
    { id: 't-6', title: 'Teknik Entegrasyon Kılavuzu', type: 'pdf', duration: '68 sayfa', category: 'technical', level: 'ileri', thumb: '🔧', description: 'API dokümantasyonu, ERP konektörleri, webhook mimarisi.', required: false },
    { id: 't-7', title: 'Rekabet Analizi & Konumlandırma', type: 'pdf', duration: '18 sayfa', category: 'sales', level: 'orta', thumb: '🎯', description: 'Rakiplerle karşılaştırma ve farklılaşma noktaları.', required: false },
    { id: 't-8', title: 'Demo Ortamı Kurulum Videosu', type: 'video', duration: '25 dk', category: 'technical', level: 'başlangıç', thumb: '⚙️', description: 'Demo hesabı açma ve müşteriye sunum hazırlığı.', required: false },
  ],

  certifications: [
    // partner user -> training progress
    { userId: 'u-p-1', trainingId: 't-1', status: 'completed', completedAt: '2024-03-20', score: 92 },
    { userId: 'u-p-1', trainingId: 't-2', status: 'completed', completedAt: '2024-04-02', score: 88 },
    { userId: 'u-p-1', trainingId: 't-5', status: 'completed', completedAt: '2024-03-25', score: 95 },
    { userId: 'u-p-1', trainingId: 't-3', status: 'in-progress', progress: 60 },
    { userId: 'u-p-2', trainingId: 't-1', status: 'completed', completedAt: '2024-08-30', score: 85 },
    { userId: 'u-p-2', trainingId: 't-4', status: 'completed', completedAt: '2024-09-15', score: 90 },
    { userId: 'u-p-3', trainingId: 't-1', status: 'completed', completedAt: '2023-11-15', score: 98 },
    { userId: 'u-p-3', trainingId: 't-2', status: 'completed', completedAt: '2023-12-01', score: 94 },
    { userId: 'u-p-3', trainingId: 't-3', status: 'completed', completedAt: '2024-01-10', score: 91 },
    { userId: 'u-p-3', trainingId: 't-4', status: 'completed', completedAt: '2024-02-20', score: 89 },
  ],

  marketingAssets: [
    { id: 'm-1', name: 'Finrota Kurumsal Sunum', type: 'pptx', size: '12.4 MB', category: 'presentation', thumb: '📊', updatedAt: '2026-03-15' },
    { id: 'm-2', name: 'Netekstre One-Pager', type: 'pdf', size: '1.2 MB', category: 'datasheet', thumb: '📄', updatedAt: '2026-02-28' },
    { id: 'm-3', name: 'Netahsilat Case Study - Eti', type: 'pdf', size: '3.8 MB', category: 'case-study', thumb: '📑', updatedAt: '2026-04-01' },
    { id: 'm-4', name: 'Logo Paketi (AI, PNG, SVG)', type: 'zip', size: '8.1 MB', category: 'brand', thumb: '🎨', updatedAt: '2025-11-20' },
    { id: 'm-5', name: 'Ürün Karşılaştırma Matrisi', type: 'xlsx', size: '480 KB', category: 'sales-tool', thumb: '📈', updatedAt: '2026-03-05' },
    { id: 'm-6', name: 'Demo Video - 3dk Overview', type: 'mp4', size: '45 MB', category: 'video', thumb: '🎬', updatedAt: '2026-01-12' },
    { id: 'm-7', name: 'ROI Hesaplama Aracı', type: 'xlsx', size: '120 KB', category: 'sales-tool', thumb: '🧮', updatedAt: '2026-04-10' },
    { id: 'm-8', name: 'Müşteri Referans Listesi', type: 'pdf', size: '2.1 MB', category: 'datasheet', thumb: '⭐', updatedAt: '2026-04-15' },
  ],

  announcements: [
    { id: 'a-1', title: '2026 Q2 Partner Programı Güncellemesi', body: 'Gold tier partnerler için komisyon oranı %20 → %22 yükseltildi. Detaylar için bilgilendirme dokümanına göz atın.', publishedAt: '2026-04-15', audience: 'all', author: 'Ayşe Demir', pinned: true },
    { id: 'a-2', title: 'Yeni Ürün: PosRapor 2.0', body: 'PosRapor 2.0 ile gelişmiş mutabakat kuralları ve AI destekli anomali tespiti geldi. Eğitim videosu kütüphanede.', publishedAt: '2026-04-08', audience: 'all', author: 'Mert Kaya' },
    { id: 'a-3', title: 'Eti Gıda Kazanıldı 🎉', body: 'ERP Plus partnerimiz öncülüğünde 950K ₺ değerindeki Eti Gıda anlaşması imzalandı. Tebrikler!', publishedAt: '2026-03-21', audience: 'all', author: 'Ayşe Demir' },
    { id: 'a-4', title: 'Partner Summit 2026 — 12 Haziran', body: 'Yıllık partner summit tarihi belli oldu. İstanbul Four Seasons\'da. Kayıtlar açıldı.', publishedAt: '2026-04-01', audience: 'all', author: 'Mert Kaya' },
  ],

  messageThreads: [
    {
      id: 'th-1', partnerId: 'p-1', subject: 'Arkas Holding - hukuk revizyonu',
      participants: ['u-fr-1', 'u-p-1'],
      lastAt: '2026-04-22T14:30:00',
      messages: [
        { id: 'msg-1', from: 'u-p-1', at: '2026-04-20T10:15:00', text: 'Arkas hukuk ekibi sözleşmenin 14. maddesinde değişiklik istiyor. SLA maddesi. Revizyon gönderebilir misiniz?' },
        { id: 'msg-2', from: 'u-fr-1', at: '2026-04-20T11:02:00', text: 'Tabii, hukuk ekibimize ilettim. Yarına dönüş yaparız.' },
        { id: 'msg-3', from: 'u-fr-1', at: '2026-04-22T14:30:00', text: 'Revizyon dokümanı hazır, ekte gönderdim. Onayınızı alınca imza sürecine geçebiliriz.' },
      ]
    },
    {
      id: 'th-2', partnerId: 'p-3', subject: 'Ülker - teknik demo planlaması',
      participants: ['u-fr-2', 'u-p-3'],
      lastAt: '2026-04-21T16:45:00',
      messages: [
        { id: 'msg-4', from: 'u-p-3', at: '2026-04-21T15:20:00', text: 'Ülker teknik ekip önümüzdeki Çarşamba demo istiyor. Sizden destek alabilir miyiz?' },
        { id: 'msg-5', from: 'u-fr-2', at: '2026-04-21T16:45:00', text: 'Onaylandı, solution engineer\'ımız katılacak. Takvim davetini gönderiyorum.' },
      ]
    },
    {
      id: 'th-3', partnerId: 'p-2', subject: 'Q1 Komisyon mutabakatı',
      participants: ['u-fr-1', 'u-p-2'],
      lastAt: '2026-04-18T09:10:00',
      messages: [
        { id: 'msg-6', from: 'u-fr-1', at: '2026-04-18T09:10:00', text: 'Selin hanım, Q1 komisyon mutabakatınız hazır. Toplam 11.700 ₺ hesabınıza geçti.' },
      ]
    },
  ],

  tickets: [
    { id: 'tk-1', partnerId: 'p-1', createdBy: 'u-p-1', subject: 'Demo ortamında Netekstre banka listesi eksik', category: 'technical', priority: 'high', status: 'open', createdAt: '2026-04-21', assignedTo: 'u-fr-2' },
    { id: 'tk-2', partnerId: 'p-2', createdBy: 'u-p-2', subject: 'Komisyon raporu PDF çıktısı', category: 'billing', priority: 'low', status: 'resolved', createdAt: '2026-04-10', resolvedAt: '2026-04-12', assignedTo: 'u-fr-1' },
    { id: 'tk-3', partnerId: 'p-3', createdBy: 'u-p-3', subject: 'Ülker için özel entegrasyon senaryosu', category: 'sales', priority: 'medium', status: 'in-progress', createdAt: '2026-04-15', assignedTo: 'u-fr-1' },
  ],
};
