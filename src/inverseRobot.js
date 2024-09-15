'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const myRobot = {};

  for (const keys in robot) {
    const robotValue = robot[keys];

    if (myRobot[robotValue]) {
      return null;
    }

    myRobot[robotValue] = keys;
  }

  return myRobot;
}

module.exports = inverseRobot;
