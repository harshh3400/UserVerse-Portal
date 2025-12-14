create table user(
    id varchar(100) primary key,
    username varchar(100) unique ,
    email varchar(100) unique not null,
    passwaord varchar(100) not null
);