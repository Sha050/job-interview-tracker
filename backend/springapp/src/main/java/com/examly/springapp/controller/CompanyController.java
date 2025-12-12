package com.examly.springapp.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.model.Company;
import com.examly.springapp.service.CompanyService;

@RestController
@RequestMapping("/api/companies")
public class CompanyController {

    @Autowired
    private CompanyService service;

    @PostMapping("")
    public Company addCompany(@RequestBody Company c) {
        return service.createCompany(c);
    }

    @GetMapping("")
    public List<Company> getAllCompanies() {
        return service.getAllCompanies();
    }

    @GetMapping("/{id}")
    public Company getCompanyById(@PathVariable Long id) {
        return service.findCompanyById(id);
    }

    @PutMapping("/{id}")
    public Company updateCompany(@PathVariable Long id, @RequestBody Company c) {
        return service.updateCompany(id, c);
    }

    @DeleteMapping("/{id}")
    public void deleteCompany(@PathVariable Long id) {
        service.deleteCompany(id);
    }

    // search by name: /api/companies/search?name=google
    @GetMapping("/search")
    public List<Company> searchCompanies(@RequestParam("name") String name) {
        return service.searchByName(name);
    }

    // optional: search by industry: /api/companies/industry?value=software
    @GetMapping("/industry")
    public List<Company> searchByIndustry(@RequestParam("value") String industry) {
        return service.searchByIndustry(industry);
    }
}
