import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';

interface Country {
  country: string;
  continent: string;
}

interface Option {
  continent: string;
  countries: string[];
}

@Component({
  selector: 'my-app',
  templateUrl: './app.component.html',
})
export class AppComponent {
  continentSelect = new FormControl();
  countrySelect = new FormControl();

  selectedContinent: string;
  selectedCountry: string;

  options: Option[] = [];
  countries: string[] = [];

  constructor(private http: HttpClient) {
    http
      .get<Country[]>(
        'https://raw.githubusercontent.com/samayo/country-json/master/src/country-by-continent.json'
      )
      .subscribe((data: Country[]) => {
        data.forEach((country) => {
          const option = this.options.find(
            (option) => option.continent === country.continent
          );
          if (!option) {
            this.options.push({
              continent: country.continent,
              countries: [country.country],
            });
          } else {
            option.countries.push(country.country);
          }
        });
        console.log('options: ', this.options);
      });
    this.continentSelect.valueChanges.subscribe((newValue) => {
      this.selectedContinent = newValue;
      this.updateSelectedCountries(newValue);
    });

    this.countrySelect.valueChanges.subscribe(
      (newValue) => (this.selectedCountry = newValue)
    );
  }

  updateSelectedCountries(continent: string) {
    this.countries = this.options.find(
      (option) => option.continent === continent
    ).countries;
  }
}
