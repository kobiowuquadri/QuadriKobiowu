// Ports are in the platform SVG's 585 × 378 viewBox. Offsets fold each board down onto the stack.
export const platformLayers = {
  gateway: { name: 'API gateway', description: 'Routes incoming requests to the right service.', color: '#9bcaff', port: [350, 81], fold: 121, side: 'right', labelY: 54 },
  service: { name: 'Service layer', description: 'Runs the application logic and coordinates reads and writes.', color: '#c7afff', port: [151, 164], fold: 72, side: 'left', labelY: 145 },
  cache: { name: 'Cache', description: 'Keeps frequently requested data close to the service.', color: '#f6c786', port: [425, 213], fold: 38, side: 'right', labelY: 224 },
  storage: { name: 'Storage', description: 'Keeps the durable copy of each record.', color: '#88dfcd', port: [160, 290], fold: 0, side: 'left', labelY: 308 },
};
