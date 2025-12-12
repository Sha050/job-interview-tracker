package com.examly.springapp.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Company;
import com.examly.springapp.repository.CompanyRepository;

@Service
public class CompanyService {

    @Autowired
    private CompanyRepository repo;

    public Company createCompany(Company c) {
        return repo.save(c);
    }

    public List<Company> getAllCompanies() {
        return repo.findAll();
    }

    public Company findCompanyById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Company with id " + id + " not found."));
    }

    public Company updateCompany(Long id, Company c) {
        Company existing = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Company with id " + id + " not found."));

        existing.setName(c.getName());
        existing.setIndustry(c.getIndustry());
        existing.setLocation(c.getLocation());
        existing.setWebsite(c.getWebsite());
        existing.setContactEmail(c.getContactEmail());
        existing.setContactPhone(c.getContactPhone());
        existing.setDescription(c.getDescription());

        return repo.save(existing);
    }

    public void deleteCompany(Long id) {
        repo.deleteById(id);
    }

    public List<Company> searchByName(String q) {
        return repo.findByNameContainingIgnoreCase(q);
    }

    public List<Company> searchByIndustry(String industry) {
        return repo.findByIndustryContainingIgnoreCase(industry);
    }
}
