 // Sample turbocharger data
          const turbochargers = [
          {
                id: 1, 
                model: "GT1549V",
                manufacturer: "Garrett",
                type: "Single‑Scroll Turbocharger",
                powerRangeMin: 300,
                powerRangeMax: 400,
                arRatio: 0.65,
                bearingType: "Journal Bearing",
                maxRpm: 160000,
                maxBoost: 20,
                efficiency: 75,
                description: "1.6 L turbocharged petrol engine used in Hyundai Grandeur/Azera GN7 Hybrid.",
                imageUrl: "img/hyundai_grandeur_2023.jpg",
                carname: "Hyundai Grandeur",
                moreinfo: "https://en.wikipedia.org/wiki/Hyundai_Grandeur"
            },
            {
                id: 2,
                model: "GT2554R",
                manufacturer: "Garrett",
                type: "Twin Scroll",
                powerRangeMin: 300,
                powerRangeMax: 450,
                arRatio: 0.86,
                bearingType: "Ball Bearing",
                maxRpm: 170000,
                maxBoost: 30,
                efficiency: 76,
                description: "Twin-scroll design for improved response and efficiency",
                imageUrl: "img/mazda-mx-5.jpg",
                carname: "Mazda MX-5 Miata",
                moreinfo: " https://en.wikipedia.org/wiki/Mazda_MX-5"
            },
            {
                id: 3,
                model: "VNT-17",
                manufacturer: "BorgWarner",
                type: "Variable Geometry",
                powerRangeMin: 250,
                powerRangeMax: 400,
                arRatio: null,
                bearingType: "Journal",
                maxRpm: 160000,
                maxBoost: 25,
                efficiency: 74,
                description: "Variable geometry for optimal performance across RPM range",
                imageUrl: "img/olswagen.jpg",
                carname: "Volkswagen Golf GTI",
                moreinfo: " https://en.wikipedia.org/wiki/Volkswagen_Golf"
            },
            {
               id: 4,
               model: "B4204T29",
               manufacturer: "BorgWarner",
               type: "Twin charged",
               powerRangeMin: 300,
               powerRangeMax: 350,
               arRatio: 0.68,
               bearingType: "Journal Bearing",
               maxRpm: 160000,
               maxBoost: 20,
               efficiency: 75,
               description: "OEM BorgWarner turbo paired with Eaton supercharger on 2.0 L B4204T29",
               imageUrl: "img/volvo_xc90.jpg",
               carname: "Volvo XC90 T6",
               moreinfo: " https://en.wikipedia.org/wiki/Volvo_XC90"
            },
            {
               id: 5,
               model: " GT2056VK",
               manufacturer: "Garrett",
               type: "VTG Turbocharger",
               powerRangeMin: 220,
               powerRangeMax: 270,
               arRatio: 0.65,
               bearingType: "Journal Bearing",
               maxRpm: 160000,
               maxBoost: 1.1,
               efficiency: 70,
               description: "OE variable‑nozzle Garrett VTG turbo used on Mercedes OM642 3.0 L V6 diesel.",
               imageUrl: "img/mercedes_gls.jpg",
               carname: "Mercedes‑Benz GL 320",
               moreinfo: " https://en.wikipedia.org/wiki/Mercedes-Benz_GL-Class"
            },
            {
                id: 6,
                model: "GT2860R",
                manufacturer: "BorgWarner",
                type: "Twin Scroll",
                powerRangeMin: 300,
                powerRangeMax: 400,
                arRatio: 0.70,
                bearingType: "Journal Bearing",
                maxRpm: 150000,
                maxBoost: 20,
                efficiency: 72,
                description: "OEM twin-scroll turbocharger used in BMW F10 535i with N55 engine .",
                imageUrl: "img/bmw_f10.jpg",
                carname: "BMW F10 535i",
                moreinfo: " https://en.wikipedia.org/wiki/BMW_5_Series_(F10)"
            },
            {
                id: "",
                model: "K03-029",
                manufacturer: "BorgWarner",
                type: "Journal Bearing",
                powerRangeMin: 150,
                powerRangeMax: 200,
                arRatio: 0.50,
                bearingType: "Journal Bearing",
                maxRpm: 130000,
                maxBoost: 15,
                efficiency: 68,
                description: "Compact turbocharger for small displacement engines",
                imageUrl: "",
                carname: "Audi A3 8P",
                moreinfo: ""
            },
            {
                id: "",
                model: "K03-029",
                manufacturer: "BorgWarner",
                type: "Journal Bearing",
                powerRangeMin: 150,
                powerRangeMax: 200,
                arRatio: 0.50,
                bearingType: "Journal Bearing",
                maxRpm: 130000,
                maxBoost: 15,
                efficiency: 68,
                description: "Compact turbocharger for small displacement engines",
                imageUrl: "",
                carname: "Skoda Octavia MK2",
                moreinfo: ""
            },
            {
                id: "",
                model: "GT1544V",
                manufacturer: "Honeywell Garrett",
                type: "Journal Bearing",
                powerRangeMin: 240,
                powerRangeMax: 240,
                arRatio: 0.85,
                bearingType: "Journal Bearing",
                maxRpm: 6500,
                maxBoost: 18,
                efficiency: 70, 
                description: "The 2015 Range Rover Evoque is a compact and prestigious SUV with a turbocharged gasoline engine.",
                imageUrl: "",
                carname: "Range Rover Evoque ",
                moreinfo: ""
            },
            {
                id: "",
                model: "GT2860RS",
                manufacturer: "Garrett",
                type: "Ball Bearing",
                powerRangeMin: 400,
                powerRangeMax: 600,
                arRatio: 0.64,
                bearingType: "Dual Ball",
                maxRpm: 180000,
                maxBoost: 35,
                efficiency: 78,
                description: "Ball bearing turbocharger for high-performance applications",
                imageUrl: "",
                carname: "Nissan S15 Silvia",
                moreinfo: ""
            },
            {
                id: "",
                model: "GT3071R",
                manufacturer: "Garrett",
                type: "Ball Bearing",
                powerRangeMin: 500,
                powerRangeMax: 700,
                arRatio: 0.64,
                bearingType: "Dual Ball",
                maxRpm: 180000,
                maxBoost: 40,
                efficiency: 80,
                description: "High-performance turbocharger for racing applications",
                imageUrl: "",
                carname: "Nissan Skyline GT-R R32",
                moreinfo: ""
            },
            {
                id: "",
                model: "GT4202R",
                manufacturer: "Garrett",
                type: "Ball Bearing",
                powerRangeMin: 800,
                powerRangeMax: 1200,
                arRatio: 0.80,
                bearingType: "Dual Ball",
                maxRpm: 180000,
                maxBoost: 50,
                efficiency: 85,
                description: "Ultimate performance turbocharger for extreme builds",
                imageUrl: "",
                carname: "Toyota Supra MK4",
                moreinfo: ""
            },
            {
                id: "",
                model: "GTX3582R",
                manufacturer: "Garrett",
                type: "Ball Bearing",
                powerRangeMin: 600,
                powerRangeMax: 1000,
                arRatio: 0.70,
                bearingType: "Dual Ball",
                maxRpm: 180000,
                maxBoost: 45,
                efficiency: 82,
                description: "High-performance turbocharger for professional racing",
                imageUrl: "",
                carname: "Ford Mustang GT350",
                moreinfo: ""
            }
            
        ];

        // Component data for interactive diagrams
const components = {
  compressor: {
    icon: "🌀",
    name: "Compressor Wheel",
    description: "Compresses intake air using centrifugal force",
    image: "./img/compressor_wheel.jpg"
  },
  turbine: {
    icon: "🔥",
    name: "Turbine Wheel",
    description: "Driven by exhaust gases to power the compressor",
    image: "./img/tourbine_wheel.jpg"
  },
  bearing: {
    icon: "⚙️",
    name: "Bearing Housing",
    description: "Supports the rotating assembly with oil lubrication",
    image: "./img/bearing_hausing.jpg"
  }
};

const hotspots = document.querySelectorAll(".hotspot");
const componentItems = document.querySelectorAll(".component-item");
const selectedComponent = document.getElementById("selectedComponent");
const mainImage = document.getElementById("mainImage");

function updateComponent(componentKey) {
  const comp = components[componentKey];
  if (!comp) return;

  // Update right side info
  selectedComponent.innerHTML = `
    <h3>${comp.icon} ${comp.name}</h3>
    <p>${comp.description}</p>
    <span class="component-badge">Active Component</span>
  `;

  // Update main image
  mainImage.src = comp.image;

  // Update active class
  componentItems.forEach(item => {
    item.classList.toggle("active", item.dataset.component === componentKey);
  });
}

// Hotspot click
hotspots.forEach(hotspot => {
  hotspot.addEventListener("click", () => {
    updateComponent(hotspot.dataset.component);
  });
});

// Sidebar click
componentItems.forEach(item => {
  item.addEventListener("click", () => {
    updateComponent(item.dataset.component);
  });
});  

function updateComponent(componentKey) {
  const comp = components[componentKey];
  if (!comp) return;

  // Şəkil animasiya (fade)
  mainImage.classList.add("fade-out");
  setTimeout(() => {
    mainImage.src = comp.image;
    mainImage.classList.remove("fade-out");
  }, 300);

  // Sağdakı yazı animasiya (slide-up)
  selectedComponent.classList.add("slide-up");
  setTimeout(() => {
    selectedComponent.innerHTML = `
      <h3>${comp.icon} ${comp.name}</h3>
      <p>${comp.description}</p>
      <span class="component-badge">Active Component</span>
    `;
    selectedComponent.classList.remove("slide-up");
  }, 300);

  // Active class sidebar üçün
  componentItems.forEach(item => {
    item.classList.toggle("active", item.dataset.component === componentKey);
  });
}


        // Initialize the website
        document.addEventListener('DOMContentLoaded', function() {
            setupNavigation();
            setupTurboShowcase();
            setupDatabase();
            setupDiagrams();
        });

        // Navigation functionality
        function setupNavigation() {
            const mobileMenuBtn = document.getElementById('mobileMenuBtn');
            const mobileMenu = document.getElementById('mobileMenu');
           
            mobileMenuBtn.addEventListener('click', function() {
                mobileMenu.style.display = mobileMenu.style.display === 'flex' ? 'none' : 'flex';
            });

            // Smooth scrolling for navigation links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                    // Close mobile menu if open
                    mobileMenu.style.display = 'none';
                });
            });
        }

        // Scroll to section function
        function scrollToSection(sectionId) {
            const element = document.getElementById(sectionId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }

        // Setup turbo showcase
        function setupTurboShowcase() {
            const turboGrid = document.getElementById('turboGrid');
    
            turbochargers.slice(0, 6).forEach(turbo => {
                const turboCard = document.createElement('div');
                turboCard.className = 'turbo-card';
                turboCard.innerHTML = `
                <img src="${turbo.imageUrl}" alt="${turbo.model}" class="turbo-image">
                    <div class="turbo-content">
                        <h3 class="turbo-title">${turbo.model}</h3>
                        <p class="turbo-description">${turbo.description}</p>
                        <div class="turbo-meta">
                            <span class="turbo-badge">${turbo.type}</span>
                            <span class="turbo-power">${turbo.powerRangeMin}-${turbo.powerRangeMax}hp</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 1rem; font-size: 0.875rem;">
                            <span style="color: #999;">A/R:</span>
                            <span style="font-family: monospace; color: var(--red);">
                                ${turbo.arRatio ? turbo.arRatio : 'Variable'}
                            </span>
                        </div>
                        <a href="${turbo.moreinfo || '#'}" target="_blank" rel="noopener noreferrer" style="text-decoration: none;">
                            <button class="btn btn-primary" style="width: 100%;">More Info</button>
                        </a>
                    </div>
                `;
                turboGrid.appendChild(turboCard);
            });
        }


        // Performance calculator
        function calculatePerformance() {
            const displacement = parseFloat(document.getElementById('displacement').value);
            const rpm = parseInt(document.getElementById('rpm').value);
            const boost = parseFloat(document.getElementById('boost').value);
            const efficiency = parseFloat(document.getElementById('efficiency').value);

            // Validation
            if (displacement <= 0 || rpm <= 0 || boost <= 0 || efficiency <= 0) {
                alert('Please enter valid positive numbers for all fields.');
                return;
            }

            if (efficiency > 100) {
                alert('Efficiency cannot exceed 100%.');
                return;
            }

            // Calculate performance
            const pressureRatio = (boost + 14.7) / 14.7;
            const volumetricEfficiency = efficiency / 100;
            const airflow = (displacement * rpm * volumetricEfficiency * pressureRatio) / (2 * 1728);
            const estimatedPower = airflow * pressureRatio * 12 * volumetricEfficiency;
            let compressorEfficiency = 85 - (pressureRatio - 1) * 5;
            compressorEfficiency = Math.max(60, Math.min(85, compressorEfficiency));

            // Display results
            const resultsContent = document.getElementById('resultsContent');
            resultsContent.innerHTML = `
                <div class="result-item">
                    <span>Airflow Required</span>
                    <span class="result-value">${Math.round(airflow * 10) / 10} CFM</span>
                </div>
                <div class="result-item">
                    <span>Pressure Ratio</span>
                    <span class="result-value">${Math.round(pressureRatio * 100) / 100}:1</span>
                </div>
                <div class="result-item">
                    <span>Estimated Power</span>
                    <span class="result-value" style="color: var(--red);">${Math.round(estimatedPower)} HP</span>
                </div>
                <div class="result-item">
                    <span>Compressor Efficiency</span>
                    <span class="result-value" style="color: #22c55e;">${Math.round(compressorEfficiency)}%</span>
                </div>
                <div style="margin-top: 1.5rem; padding: 1rem; background: rgba(229, 62, 62, 0.2); border-radius: 0.5rem;">
                    <p style="font-size: 0.875rem; color: var(--red); display: flex; align-items: center;">
                        ℹ️ Results are estimates based on theoretical calculations. Actual performance may vary.
                    </p>
                </div>
            `;
        }

 

        // Setup database
        function setupDatabase() {
            const searchInput = document.getElementById('searchInput');
            const typeFilter = document.getElementById('typeFilter');
           
            function updateTable() {
                const searchTerm = searchInput.value.toLowerCase();
                const selectedType = typeFilter.value;
               
                const filteredTurbos = turbochargers.filter(turbo => {
                    const matchesSearch = searchTerm === '' ||
                        turbo.model.toLowerCase().includes(searchTerm) ||
                        turbo.manufacturer.toLowerCase().includes(searchTerm) ||
                        turbo.description.toLowerCase().includes(searchTerm);
                   
                    const matchesType = selectedType === '' || turbo.type === selectedType;
                   
                    return matchesSearch && matchesType;
                });
               
                const tableBody = document.getElementById('databaseTableBody');
                tableBody.innerHTML = '';
               
                if (filteredTurbos.length === 0) {
                    tableBody.innerHTML = `
                        <tr>
                            <td colspan="6" style="text-align: center; color: #999;">
                                No turbochargers found
                            </td>
                        </tr>
                    `;
                    return;
                }
               
                filteredTurbos.forEach(turbo => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td style="font-weight: 600;">${turbo.model || turbo.modelm}</td>
                        <td><span class="turbo-badge">${turbo.type || turbo.typem}</span></td>
                        <td style="font-family: monospace; color: var(--red);">${turbo.powerRangeMin || turbo.powerRangeMinm}-${turbo.powerRangeMax || turbo.powerRangeMaxm}hp</td>
                        <td style="font-family: monospace;">${turbo.arRatio || turbo.arRatiom || 'Variable'}</td>
                        <td style="color: #22c55e; font-size: 0.875rem;">${turbo.bearingType || turbo.bearingTypem}</td>
                        <td>
                            <span class="car-models">${turbo.carname || turbo.carnamem || 'N/A'}</
                        </td>
                    `;
                    tableBody.appendChild(row);
                });
            }
           
            searchInput.addEventListener('input', updateTable);
            typeFilter.addEventListener('change', updateTable);
           
            // Initial table population
            updateTable();
        }







        // Setup interactive diagrams
        function setupDiagrams() {
            const componentItems = document.querySelectorAll('.component-item');
            const hotspots = document.querySelectorAll('.hotspot');
            const selectedComponent = document.getElementById('selectedComponent');
           
            function selectComponent(componentId) {
                // Remove active class from all items
                componentItems.forEach(item => item.classList.remove('active'));
               
                // Add active class to selected item
                const selectedItem = document.querySelector(`[data-component="${componentId}"]`);
                if (selectedItem && selectedItem.classList.contains('component-item')) {
                    selectedItem.classList.add('active');
                }
               
                // Update selected component display
                const component = components[componentId];
                if (component) {
                    selectedComponent.innerHTML = `
                        <h3>${component.icon} ${component.name}</h3>
                        <p>${component.description}</p>
                        <span class="component-badge">Active Component</span>
                    `;
                }
            }
           
            // Add click listeners to component items
            componentItems.forEach(item => {
                item.addEventListener('click', function() {
                    const componentId = this.getAttribute('data-component');
                    selectComponent(componentId);
                });
            });
           
            // Add click listeners to hotspots
            hotspots.forEach(hotspot => {
                hotspot.addEventListener('click', function() {
                    const componentId = this.getAttribute('data-component');
                    selectComponent(componentId);
                });
            });
        }