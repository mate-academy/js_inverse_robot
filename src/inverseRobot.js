'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};

  const keys = Object.keys(robot);
  const values = Object.values(robot);

  const lengthValues = values.length;
  const lengthUniqValues = (new Set(values)).size;

  if (lengthValues !== lengthUniqValues) {
    return null;
  }

  for (let i = 0; i < lengthValues; i++) {
    newRobot[values[i]] = keys[i];
  }

  return newRobot;
}

module.exports = inverseRobot;
