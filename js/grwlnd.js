console.log("Growing Landing: JavaScript подключён");

if (document.querySelector("#profile-name")) {

  
    const fullName = "Ичам";                 
    const profession = "Веб-разработчик";    
    const city = "Бишкек";                   
    let age = 19;                           
    const isStudent = true;                  
    const description = "Меня зовут Ичам. Что я люблю и что ненавижу - не скажу. Мои мечты на будущее… тоже не думал об этом. А увлечения у меня разные.";

    console.log("Имя:", fullName);
    console.log("Профессия:", profession);
    console.log("Город:", city);
    console.log("Возраст:", age);
    console.log("Студент:", isStudent);
    console.log("----------");

    document.querySelector("#profile-name").textContent = fullName;
    document.querySelector("#profile-profession").textContent = profession;
    document.querySelector("#profile-city").textContent = city;
    document.querySelector("#profile-age").textContent = age + " лет";
    document.querySelector("#profile-status").textContent = isStudent ? "Студент" : "Не студент";
    document.querySelector("#profile-avatar").textContent = fullName[0];

  
    const completedProjects = 6;     
    const newProjects = 3;           
    const monthsText = "6";          
    const months = Number(monthsText); 
    const hoursPerProject = 15;     

    const totalProjects = completedProjects + newProjects;   
    const inProgress = totalProjects - completedProjects;    
    const practiceHours = totalProjects * hoursPerProject;   
    const averagePerMonth = totalProjects / months;          
    const groupRemainder = totalProjects % 2;                

    console.log("Завершено проектов:", completedProjects);
    console.log("Добавлено новых:", newProjects);
    console.log("Всего проектов:", totalProjects);
    console.log("Ещё в работе:", inProgress);
    console.log("Часов практики:", practiceHours);
    console.log("Среднее в месяц:", averagePerMonth);
    console.log("Остаток при делении на группы по 2:", groupRemainder);
    console.log("----------");

  
    let projectCounter = completedProjects;     
    console.log("Начало (=):", projectCounter); 
    projectCounter += 2;                        
    console.log("После += 2:", projectCounter); 
    projectCounter -= 1;                        
    console.log("После -= 1:", projectCounter); 
    projectCounter++;                           
    console.log("После ++:", projectCounter);   
    projectCounter--;                           
    console.log("После --:", projectCounter);   
    console.log("----------");

    
    const numberFromString = Number("5");     // строка -> число
    const stringFromNumber = String(10);      // число -> строка
    console.log('Строка "5" в число:', numberFromString);
    console.log('Число 10 в строку:', `"${stringFromNumber}"`);
    console.log("----------");

    document.querySelector("#stat-total").textContent = totalProjects;
    document.querySelector("#stat-completed").textContent = completedProjects;
    document.querySelector("#stat-average").textContent = averagePerMonth.toFixed(1);
    document.querySelector("#stat-months").textContent = months;

    
    const projectName = "Growing Landing";

    const nameLength = fullName.length;                 
    const projectUpper = projectName.toUpperCase();     
    const professionLower = profession.toLowerCase();

    console.log("Длина имени:", nameLength);
    console.log("Название проекта:", projectUpper);
    console.log("Профессия (нижний регистр):", professionLower);

    
    const sentenceConcat = "Меня зовут " + fullName + ". Я живу в городе " + city + ".";
    const sentenceTemplate = `Я ${fullName}, ${professionLower}, делаю проект ${projectName}.`;

    console.log("Конкатенация:", sentenceConcat);
    console.log("Шаблонная строка:", sentenceTemplate);

   
    const bioElement = document.querySelector("#profile-bio");
    console.log("Текст до изменения:", bioElement.textContent);
    bioElement.textContent = description;
    console.log("Текст после изменения:", bioElement.textContent);
    console.log("----------");

    document.querySelector("#info-name").textContent = fullName;
    document.querySelector("#info-profession").textContent = professionLower;
    document.querySelector("#info-city").textContent = city;
    document.querySelector("#info-age").textContent = `${age} лет`;
    document.querySelector("#info-student").textContent = isStudent ? "Да" : "Нет";
    document.querySelector("#info-project").textContent = projectUpper;
    document.querySelector("#sentence-concat").textContent = sentenceConcat;
    document.querySelector("#sentence-template").textContent = sentenceTemplate;

  
    console.log("Тип имени:", typeof fullName);      
    console.log("Тип возраста:", typeof age);        
    console.log("Тип студента:", typeof isStudent);  

    
    console.log('"5" + 2 =', "5" + 2);
    console.log('Number("5") + 2 =', Number("5") + 2);
    console.log('Number("Привет"):', Number("Привет"));
}