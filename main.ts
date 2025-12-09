/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Matheus Quinzan
 * Created on: Sep 2020
 * This program moves 2 stepper motors forwards and detecs if there is a wall infront moves back 10 cm and turns 90 degrees
 */
//variable
let sonardistance

//setup
basic.clearScreen()
basic.showIcon(IconNames.Duck)
while (true) {
    basic.showIcon(IconNames.Duck)
    sonardistance = sonar.ping(
        DigitalPin.P1,
        DigitalPin.P2,
        PingUnit.Centimeters
    )

    if (sonardistance > 10) {
        // move forward
        robotbit.StpCarMove(10, 48)
    } else {
        // obstacle detected
        robotbit.StpCarMove(0, 48)
        basic.showIcon(IconNames.No)
        basic.pause(500)
        // reverse 10 cm
        robotbit.StpCarMove(-10, 48)
        basic.pause(1000)
        // turn 90 degrees
        robotbit.StepperTurn(2, 90)
        basic.pause(1000)
        // resume forward
        robotbit.StpCarMove(10, 48)
        basic.showIcon(IconNames.Happy)
    }
}