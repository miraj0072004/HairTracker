export function buildFeedback(analysis, densityDeltaPercent, context = {}) {
  const disclaimers = [
    'This tool does not provide a diagnosis.',
    'Consult a dermatologist for medical decisions.'
  ];

  if (analysis.riskLevel === 'high') {
    return {
      headline: 'Elevated risk pattern detected',
      advice: 'Please seek professional assessment soon.',
      action: 'consult_dermatologist',
      disclaimers
    };
  }

  if ((context.timeSinceTransplantDays || 0) > 0 && (context.timeSinceTransplantDays || 0) < 120) {
    return {
      headline: 'Recovery phase tracking',
      advice: 'Early fluctuations can be normal after transplant. Keep documenting weekly.',
      action: 'continue_regimen',
      disclaimers
    };
  }

  if (densityDeltaPercent >= 5) {
    return {
      headline: 'Positive trend',
      advice: 'Progress appears favorable. Continue your current routine consistently.',
      action: 'continue_regimen',
      disclaimers
    };
  }

  if (densityDeltaPercent <= -5 || analysis.riskLevel === 'moderate') {
    return {
      headline: 'Mixed or declining trend',
      advice: 'Monitor closely and consider discussing options with a professional.',
      action: 'monitor_and_consult',
      disclaimers
    };
  }

  return {
    headline: 'Stable pattern',
    advice: 'Maintain consistent photo conditions and treatment tracking.',
    action: 'continue_tracking',
    disclaimers
  };
}
