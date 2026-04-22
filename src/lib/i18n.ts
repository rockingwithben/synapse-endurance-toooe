export type TechLang = 'EN' | 'VN' | 'ES';

export interface MissionStrings {
  protocol_title: string;
  status_label: string;
  active_directive: string;
  mission_parameters: string;
  recovery_bonus: string;
  heat_warning: string;
  ready_score: string;
  neural_sync: string;
  tactical_discipline: string;
  sober_days: string;
  gravity_tax: string;
  verified_status: string;
  locked_status: string;
  share_moment: string;
  system_warning_missing_data: string;
  statuses: {
    CRITICAL: string;
    CAUTION: string;
    READY: string;
    OPTIMAL: string;
  };
  protocols: {
    CRITICAL: string;
    CAUTION: string;
    READY: string;
    OPTIMAL: string;
  };
}

export const translations: Record<TechLang, MissionStrings> = {
  EN: {
    protocol_title: "Mission Protocol",
    status_label: "STATUS",
    active_directive: "Active Mission Directive",
    mission_parameters: "Mission Parameters",
    recovery_bonus: "RECOVERY SCALING",
    heat_warning: "HEAT INDEX CRITICAL: ADD 1000ML ELECTROLYTES.",
    ready_score: "Readiness Score",
    neural_sync: "Neural Sync",
    tactical_discipline: "Tactical Discipline",
    sober_days: "Sober Days",
    gravity_tax: "Gravity Tax",
    verified_status: "VERIFIED",
    locked_status: "CORE_LOCKED",
    share_moment: "SHARE MOMENT",
    system_warning_missing_data: "SYSTEM WARNING: INCOMPLETE DATA LOGGED. BIOMETRICS UNRELIABLE.",
    statuses: {
      CRITICAL: "CRITICAL",
      CAUTION: "CAUTION",
      READY: "READY",
      OPTIMAL: "OPTIMAL"
    },
    protocols: {
      CRITICAL: "Active Recovery / Mobility Only. No High-Intensity load authorized.",
      CAUTION: "Zone 2 Endurance. Monitor heart rate drift carefully.",
      READY: "Threshold Session permitted. Sustain Grade 4 Intensity.",
      OPTIMAL: "High Intensity / Redline Session Authorized. Peak performance state detected."
    }
  },
  VN: {
    protocol_title: "Giao Thức Nhiệm Vụ",
    status_label: "TRẠNG THÁI",
    active_directive: "Chỉ Thị Nhiệm Vụ Hoạt Động",
    mission_parameters: "Thông Số Nhiệm Vụ",
    recovery_bonus: "TỈ LỆ PHỤC HỒI",
    heat_warning: "CHỈ SỐ NHIỆT NGUY CẤP: THÊM 1000ML ĐIỆN GIẢI.",
    ready_score: "Điểm Sẵn Sàng",
    neural_sync: "Đồng Bộ Thần Kinh",
    tactical_discipline: "Kỷ Luật Chiến Thuật",
    sober_days: "Ngày Tỉnh Táo",
    gravity_tax: "Thuế Trọng Lực",
    verified_status: "ĐÃ XÁC MINH",
    locked_status: "ĐÃ KHÓA",
    share_moment: "CHIA SẺ KHOẢNH KHẮC",
    system_warning_missing_data: "CẢNH BÁO HỆ THỐNG: DỮ LIỆU CHƯA HOÀN THÀNH. SINH TRẮC HỌC KHÔNG TIN CẬY.",
    statuses: {
      CRITICAL: "NGUY CẤP",
      CAUTION: "CẢNH BÁO",
      READY: "SẴN SÀNG",
      OPTIMAL: "TỐI ƯU"
    },
    protocols: {
      CRITICAL: "Chỉ Phục Hồi Chủ Động / Vận Động. Không được phép tải cường độ cao.",
      CAUTION: "Sức Bền Vùng 2. Theo dõi kỹ độ trôi nhịp tim.",
      READY: "Cho phép buổi tập Ngưỡng. Duy trì Cường độ Cấp 4.",
      OPTIMAL: "Đã cho phép buổi tập Cường độ cao / Vạch đỏ. Đã phát hiện trạng thái hiệu suất đỉnh cao."
    }
  },
  ES: {
    protocol_title: "Protocolo de Misión",
    status_label: "ESTADO",
    active_directive: "Directiva de Misión Activa",
    mission_parameters: "Parámetros de Misión",
    recovery_bonus: "ESCALA DE RECUPERACIÓN",
    heat_warning: "ÍNDICE DE CALOR CRÍTICO: AGREGAR 1000ML DE ELECTROLITOS.",
    ready_score: "Puntuación de Preparación",
    neural_sync: "Sincronización Neural",
    tactical_discipline: "Disciplina Táctica",
    sober_days: "Días Sobrio",
    gravity_tax: "Impuesto de Gravedad",
    verified_status: "VERIFICADO",
    locked_status: "NÚCLEO_BLOQUEADO",
    share_moment: "COMPARTIR MOMENTO",
    system_warning_missing_data: "ADVERTENCIA DEL SISTEMA: DATOS INCOMPLETOS. BIOMETRÍA NO CONFIABLE.",
    statuses: {
      CRITICAL: "CRÍTICO",
      CAUTION: "PRECAUCIÓN",
      READY: "LISTO",
      OPTIMAL: "ÓPTIMO"
    },
    protocols: {
      CRITICAL: "Solo Recuperación Activa / Movilidad. No se permite carga de alta intensidad.",
      CAUTION: "Resistencia Zona 2. Monitorear derivación de frecuencia cardíaca.",
      READY: "Sesión de Umbral permitida. Mantener Intensidad Grado 4.",
      OPTIMAL: "Sesión de Alta Intensidad / Línea Roja Autorizada. Estado de máximo rendimiento detectado."
    }
  }
};
