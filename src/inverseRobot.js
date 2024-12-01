'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const rezult = {};

  for (const key of Object.keys(robot)) {
    if (rezult.hasOwnProperty(robot[key])) {
      return null;
    }

    rezult[robot[key]] = key;
  }

  return rezult;
}

module.exports = inverseRobot;
