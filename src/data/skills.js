import { FaJava, FaReact, FaHtml5, FaCss3Alt, FaJs, FaDatabase, FaCode,FaGitAlt, FaGithub } from 'react-icons/fa';
import { SiSpringboot, SiHibernate, SiSpringsecurity, SiMysql, SiIntellijidea ,SiPostman } from 'react-icons/si';

export const skills = [
    { name: 'Java', icon: FaJava, category: 'Backend' },
    { name: 'Spring Boot', icon: SiSpringboot, category: 'Backend' },
    { name: 'Hibernate', icon: SiHibernate, category: 'Backend' },
    { name: 'Spring Security', icon: SiSpringsecurity, category: 'Backend' },
    { name: 'JDBC', icon: FaDatabase, category: 'Backend' },
    { name: 'MySQL', icon: SiMysql, category: 'Database' },
    { name: 'React', icon: FaReact, category: 'Frontend' },
    { name: 'HTML', icon: FaHtml5, category: 'Frontend' },
    { name: 'CSS', icon: FaCss3Alt, category: 'Frontend' },
    { name: 'JavaScript', icon: FaJs, category: 'Frontend' },
    { name: 'VS Code', icon: FaCode, category: 'Tools' },
    { name: 'IntelliJ IDEA', icon: SiIntellijidea, category: 'Tools' },
    { name: 'Git', icon: FaGitAlt, category: 'Tools' },
    { name: 'GitHub', icon: FaGithub, category: 'Tools' },
    { name: 'Postman', icon: SiPostman, category: 'Tools' },
];
