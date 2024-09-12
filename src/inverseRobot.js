'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const keys = Object.keys(robot);
  const values = Object.values(robot);
  const newRobot = {};

  for (let i = 0; i < values.length; i++) {
    if (values.includes(values[i], i + 1)) {
      return null;
    }

    newRobot[values[i]] = keys[i];
  }

  return newRobot;
}

module.exports = inverseRobot;
