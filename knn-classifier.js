/**
 * Módulo de Classificação KNN (K-Nearest Neighbors)
 * Agrupa imóveis por "vizinhança de conveniência" e características.
 */

const KNN = require('ml-knn');

class PropertyClassifier {
    constructor() {
        this.knn = null;
        this.labels = [];
        this.trainingData = [];
    }

    /**
     * Prepara os dados para o KNN.
     * Features: [latitude, longitude, proximidade_metro, qualidade_bairro]
     * Labels: 0 (Econômico), 1 (Standard), 2 (Premium/Alta Atratividade)
     */
    train(properties) {
        this.trainingData = properties.map(p => [
            p.lat,
            p.lng,
            p.metroDistance, // km até metrô mais próximo
            p.amenitiesCount // qtd de facilidades
        ]);
        
        this.labels = properties.map(p => p.category);
        this.knn = new KNN(this.trainingData, this.labels, { k: 3 });
    }

    /**
     * Classifica um novo imóvel ou um imóvel existente no contexto de um evento.
     */
    classify(property) {
        if (!this.knn) throw new Error("Modelo KNN não treinado.");
        
        const input = [
            property.lat,
            property.lng,
            property.metroDistance,
            property.amenitiesCount
        ];
        
        const prediction = this.knn.predict(input);
        return {
            categoryId: prediction,
            categoryName: this.getCategoryName(prediction)
        };
    }

    getCategoryName(id) {
        const names = ["Econômico", "Standard", "Premium"];
        return names[id] || "Desconhecido";
    }
}

module.exports = PropertyClassifier;
