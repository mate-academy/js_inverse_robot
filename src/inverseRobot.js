'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  let result = {};

  for (const oldKey in robot) {
    const oldParametr = robot[oldKey];
    const newKey = oldParametr;
    const newParametr = oldKey;

    if (result.hasOwnProperty(newKey)) {
      result = null;

      return result;
    };

    result[newKey] = newParametr;
  }

  return result;
}

module.exports = inverseRobot;
