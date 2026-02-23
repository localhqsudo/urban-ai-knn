/**
 * Módulo de Isócronas e Cálculo de Tempo de Viagem
 * Simula a lógica de Grafos e Isócronas para São Paulo.
 */

const turf = require('@turf/turf');

class TravelTimeEngine {
    constructor() {
        // Velocidades médias em SP (km/h)
        this.velocities = {
            walking: 5,
            driving_peak: 12,
            driving_offpeak: 30,
            transit: 25 // Média Metrô/CPTM
        };
    }

    /**
     * Calcula o tempo de viagem estimado entre dois pontos.
     * Em uma implementação real, isso consultaria um motor de roteamento (OSRM, GraphHopper ou Google Maps).
     * Aqui simulamos considerando o "fator SP" (trânsito e conexões).
     */
    calculateTravelTime(origin, destination, mode = 'transit', isPeakHour = false) {
        const distance = turf.distance(origin, destination, { units: 'kilometers' });
        let velocity = this.velocities[mode];

        if (mode === 'driving' && isPeakHour) {
            velocity = this.velocities.driving_peak;
        } else if (mode === 'driving') {
            velocity = this.velocities.driving_offpeak;
        }

        // Adiciona um "overhead" de 20% para semáforos e baldeações
        const timeInHours = (distance / velocity) * 1.2;
        return timeInHours * 60; // retorna em minutos
    }

    /**
     * Gera um polígono de isócrona simplificado.
     * Representa a área alcançável em X minutos.
     */
    generateIsochrone(center, maxMinutes, mode = 'transit') {
        const velocity = this.velocities[mode];
        const maxDistanceKm = (velocity * (maxMinutes / 60)) / 1.2;
        
        // Em um sistema real, o polígono seria irregular baseado nas vias.
        // Aqui usamos um círculo para representar a área de influência lógica.
        return turf.circle(center, maxDistanceKm, { steps: 64, units: 'kilometers' });
    }

    /**
     * Verifica se um imóvel está dentro da área de influência de um evento.
     */
    isPropertyNearEvent(propertyCoord, eventCoord, thresholdMinutes = 20) {
        const time = this.calculateTravelTime(propertyCoord, eventCoord, 'transit');
        return {
            isNear: time <= thresholdMinutes,
            travelTime: time
        };
    }
}

module.exports = TravelTimeEngine;
