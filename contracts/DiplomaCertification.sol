// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract DiplomaCertification {
    address public admin;

    struct Diploma {
        string studentName;
        string diplomaName;
        string institution;
        string issueDate;
        string diplomaHash;
        bool exists;
    }

    mapping(string => Diploma) private diplomas;

    event DiplomaIssued(string diplomaId, string studentName, string diplomaName);

    constructor() {
        admin = msg.sender;
    }

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can issue diplomas");
        _;
    }

    function issueDiploma(
        string memory diplomaId,
        string memory studentName,
        string memory diplomaName,
        string memory institution,
        string memory issueDate,
        string memory diplomaHash
    ) public onlyAdmin {
        require(!diplomas[diplomaId].exists, "Diploma already exists");

        diplomas[diplomaId] = Diploma(
            studentName,
            diplomaName,
            institution,
            issueDate,
            diplomaHash,
            true
        );

        emit DiplomaIssued(diplomaId, studentName, diplomaName);
    }

    function verifyDiploma(string memory diplomaId)
        public
        view
        returns (
            string memory studentName,
            string memory diplomaName,
            string memory institution,
            string memory issueDate,
            string memory diplomaHash,
            bool exists
        )
    {
        Diploma memory d = diplomas[diplomaId];

        return (
            d.studentName,
            d.diplomaName,
            d.institution,
            d.issueDate,
            d.diplomaHash,
            d.exists
        );
    }
}
