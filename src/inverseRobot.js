'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here

  const newRobot = {};

  for (const key in robot) {
    const value = robot[key];

    if (newRobot[value]) {
      return null;
    }
    newRobot[value] = key;
  }

  return newRobot;
}

// const robot = {a: 1, b: 2}
// console.log(inverseRobot(robot))
// debugger

module.exports = inverseRobot;
