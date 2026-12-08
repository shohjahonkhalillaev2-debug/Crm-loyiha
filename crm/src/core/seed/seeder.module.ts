import { Module } from "@nestjs/common";
import { UserSeeder } from "./user.seeder.js";

   @Module({
    providers:[UserSeeder]
   })

   export class SeederModule{}